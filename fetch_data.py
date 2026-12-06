#!/usr/bin/env python3
"""
Market dashboard data builder.

Pulls economic and market data from official / public sources, works out the
context for each reading (12-month change, 10-year low/high, percentile),
and writes docs/data.js + docs/data.json for the dashboard page to display.

Usage:
    python fetch_data.py            # fetch live data and write the files
    python fetch_data.py --check    # fetch and print results, write nothing
    python fetch_data.py --sample   # write SYNTHETIC data to preview the layout

Needs only the Python standard library (3.9+). No API keys.
If one series fails, the previous good value is kept and flagged as stale,
so one broken source never blanks the whole dashboard.
"""
import csv
import datetime as dt
import io
import json
import math
import os
import random
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).parent
DOCS = ROOT / "docs"
UA = "Mozilla/5.0 (compatible; MarketDashboard/1.0)"
TODAY = dt.date.today()

# Historic highs, lows and percentiles use only this many years of readings,
# counted back from each series' latest reading. Applies to every series.
HISTORY_YEARS = 10

# ----------------------------------------------------------------------------
# Low-level helpers
# ----------------------------------------------------------------------------

def http_get(url, tries=2, timeout=20):
    last = None
    for i in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "*/*"})
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return r.read()
        except Exception as e:  # noqa: BLE001
            last = e
            time.sleep(2 * (i + 1))
    raise RuntimeError(f"GET failed: {url} ({last})")


def month_end(y, m):
    nxt = dt.date(y + (m == 12), (m % 12) + 1, 1)
    return nxt - dt.timedelta(days=1)


def parse_date(s):
    s = s.strip()
    for fmt in ("%d-%b-%Y", "%d %b %Y", "%b-%Y", "%Y-%m-%d", "%d/%m/%Y", "%b %Y", "%Y"):
        try:
            d = dt.datetime.strptime(s, fmt).date()
            return d
        except ValueError:
            continue
    return None


def to_float(s):
    try:
        v = float(str(s).replace(",", "").strip())
        return None if math.isnan(v) else v
    except ValueError:
        return None


def quarter_end(series):
    """FRED stamps quarters with their first day; move to the last day."""
    return [(month_end(d.year, d.month + 2), v) for d, v in series]


def yoy(series, lag=None):
    """Year-on-year % change, matched by calendar month.

    Matching by month (not by list position) means a missing month, such as the
    US CPI for October 2025 which was never published, cannot shift every later
    comparison by a month. If the same month a year earlier is missing, the
    average of the months either side is used. (lag is kept only so existing
    calls still work.)
    """
    by = {(d.year, d.month): v for d, v in series}

    def prior(y, m):
        v = by.get((y - 1, m))
        if v is not None:
            return v
        before = by.get((y - 1, m - 1) if m > 1 else (y - 2, 12))
        after = by.get((y - 1, m + 1) if m < 12 else (y, 1))
        if before is not None and after is not None:
            return (before + after) / 2
        return None

    out = []
    for d, v in sorted(series):
        p = prior(d.year, d.month)
        if p:
            out.append((d, (v / p - 1) * 100))
    return out

# ----------------------------------------------------------------------------
# Source fetchers (each returns a sorted list of (date, value))
# ----------------------------------------------------------------------------

def fred(series_id):
    """Uses the FRED API if a FRED_API_KEY is set, else the public CSV download."""
    key = os.environ.get("FRED_API_KEY", "").strip()
    out = []
    if key:
        url = ("https://api.stlouisfed.org/fred/series/observations?series_id="
               + series_id + "&api_key=" + key + "&file_type=json")
        data = json.loads(http_get(url, timeout=60))
        for o in data.get("observations", []):
            d, v = parse_date(o["date"]), to_float(o["value"])
            if d and v is not None:
                out.append((d, v))
    else:
        url = "https://fred.stlouisfed.org/graph/fredgraph.csv?id=" + series_id
        text = http_get(url, tries=3, timeout=60).decode("utf-8-sig", errors="replace")
        for r in list(csv.reader(io.StringIO(text)))[1:]:
            if len(r) < 2:
                continue
            d, v = parse_date(r[0]), to_float(r[1])
            if d and v is not None:
                out.append((d, v))
    if not out:
        raise RuntimeError(f"FRED {series_id}: no data")
    return sorted(out)


def rba(table, series_id):
    url = f"https://www.rba.gov.au/statistics/tables/csv/{table}-data.csv"
    text = http_get(url).decode("utf-8-sig", errors="replace")
    rows = list(csv.reader(io.StringIO(text)))
    hdr = next((i for i, r in enumerate(rows) if r and r[0].strip().lower() == "series id"), None)
    if hdr is None:
        raise RuntimeError(f"RBA {table}: 'Series ID' row not found")
    cols = [c.strip() for c in rows[hdr]]
    if series_id not in cols:
        raise RuntimeError(f"RBA {table}: series {series_id} not in table")
    idx = cols.index(series_id)
    out = []
    for r in rows[hdr + 1:]:
        if len(r) <= idx:
            continue
        d, v = parse_date(r[0]), to_float(r[idx])
        if d and v is not None:
            out.append((d, v))
    if not out:
        raise RuntimeError(f"RBA {table}/{series_id}: no data")
    return sorted(out)


def rba_cash_rate_target():
    """Official cash rate target from RBA Table A2 (one row per decision).

    The target is a step function, so it is expanded to one reading per
    month-end, plus a final reading for today showing the current target.
    """
    changes = sorted(rba("a2", "ARBAMPCNCRT"))
    out, idx, cur = [], 0, None
    y, m = changes[0][0].year, changes[0][0].month
    while month_end(y, m) < TODAY:
        me = month_end(y, m)
        while idx < len(changes) and changes[idx][0] <= me:
            cur = changes[idx][1]
            idx += 1
        if cur is not None:
            out.append((me, cur))
        y, m = (y + 1, 1) if m == 12 else (y, m + 1)
    while idx < len(changes) and changes[idx][0] <= TODAY:
        cur = changes[idx][1]
        idx += 1
    out.append((TODAY, cur))
    return out


def yahoo(symbol):
    url = ("https://query1.finance.yahoo.com/v8/finance/chart/"
           + urllib.parse.quote(symbol) + "?range=max&interval=1mo")
    data = json.loads(http_get(url))
    res = data["chart"]["result"][0]
    ts = res["timestamp"]
    closes = res["indicators"]["quote"][0]["close"]
    out = [(dt.datetime.fromtimestamp(t, dt.timezone.utc).date(), c) for t, c in zip(ts, closes) if c is not None]
    meta = res.get("meta", {})
    px, t = meta.get("regularMarketPrice"), meta.get("regularMarketTime")
    if px and t:
        d = dt.datetime.fromtimestamp(t, dt.timezone.utc).date()
        if out and (out[-1][0].year, out[-1][0].month) == (d.year, d.month):
            out[-1] = (d, px)  # replace this month's partial bar with the latest price
        else:
            out.append((d, px))
    if len(out) < 24:
        raise RuntimeError(f"Yahoo {symbol}: too little data")
    return sorted(out)


def imf(indicator, code="WEOWORLD"):
    url = f"https://www.imf.org/external/datamapper/api/v1/{indicator}/{code}"
    data = json.loads(http_get(url))
    vals = data["values"][indicator][code]
    out = [(dt.date(int(y), 12, 31), float(v)) for y, v in vals.items()
           if v is not None and int(y) <= TODAY.year]
    if not out:
        raise RuntimeError(f"IMF {indicator}/{code}: no data")
    return sorted(out)


def worldbank(country, indicator):
    url = (f"https://api.worldbank.org/v2/country/{country}/indicator/{indicator}"
           "?format=json&per_page=200")
    data = json.loads(http_get(url))
    out = [(dt.date(int(r["date"]), 12, 31), float(r["value"]))
           for r in data[1] if r.get("value") is not None]
    if not out:
        raise RuntimeError(f"World Bank {country}/{indicator}: no data")
    return sorted(out)


def first_working(*fetchers):
    errs = []
    for f in fetchers:
        try:
            return f()
        except Exception as e:  # noqa: BLE001
            errs.append(str(e))
    raise RuntimeError("; ".join(errs))


def to_monthly(series):
    """Keep the last reading in each month (so the final point is the latest reading)."""
    last = {}
    for d, v in sorted(series):
        last[(d.year, d.month)] = (d, v)
    return [last[k] for k in sorted(last)]


def ecb_euro_10y():
    """Euro area AAA government 10-year yield (daily), from the ECB data portal."""
    url = ("https://data-api.ecb.europa.eu/service/data/YC/"
           "B.U2.EUR.4F.G_N_A.SV_C_YM.SR_10Y?format=csvdata&startPeriod=1999-01-01")
    text = http_get(url, timeout=60).decode("utf-8-sig", errors="replace")
    rows = list(csv.reader(io.StringIO(text)))
    hdr = rows[0]
    ti, vi = hdr.index("TIME_PERIOD"), hdr.index("OBS_VALUE")
    out = []
    for r in rows[1:]:
        d, v = parse_date(r[ti]), to_float(r[vi])
        if d and v is not None:
            out.append((d, v))
    if not out:
        raise RuntimeError("ECB euro 10y: no data")
    return sorted(out)


def basket_average(comps, min_n=3, max_age=120):
    """Simple average of several monthly series.

    comps maps a name to a list of (series_label, fetch_function) candidates,
    tried in order. A candidate is skipped if it fails or its latest reading is
    more than max_age days old, so a stale feed can never drag the average back
    to an out-of-date month. Returns (series, note).
    """
    monthly, used, missed = {}, [], []
    for name, cands in comps.items():
        got = None
        for label, fn in cands:
            try:
                ser = to_monthly(fn())
            except Exception as e:  # noqa: BLE001
                print(f"        {name}: {label} failed ({e})")
                continue
            age = (TODAY - ser[-1][0]).days
            if age > max_age:
                print(f"        {name}: {label} is out of date (last reading {ser[-1][0]}), skipped")
                continue
            got = (label, ser)
            break
        if not got:
            missed.append(name)
            continue
        label, ser = got
        print(f"        {name}: using {label}, latest {ser[-1][1]:.2f} on {ser[-1][0]}")
        monthly[name] = {(d.year, d.month): v for d, v in ser}
        used.append(name)
    if len(used) < min_n:
        raise RuntimeError(f"fewer than {min_n} up-to-date series available")
    months = sorted({k for m in monthly.values() for k in m})
    state, out = {}, []
    for ym in months:
        for n in used:
            if ym in monthly[n]:
                state[n] = (ym, monthly[n][ym])
        ok = all(n in state and (ym[0] * 12 + ym[1]) - (state[n][0][0] * 12 + state[n][0][1]) <= 3
                 for n in used)
        if ok:
            out.append((month_end(*ym), sum(state[n][1] for n in used) / len(used)))
    note = f"Average of {', '.join(used)}" + (f" (unavailable: {', '.join(missed)})" if missed else "")
    return out, note


def major_central_banks_avg():
    """Average of the policy (or closest overnight) rates of five major central banks."""
    F = lambda sid: (sid, lambda: fred(sid))  # noqa: E731
    return basket_average({
        "Fed": [F("FEDFUNDS")],
        "ECB": [F("ECBDFR")],
        "BoE": [F("IUDSOIA"), F("IRSTCI01GBM156N"), F("BOERUKM"), F("IRSTCB01GBM156N")],
        "BoJ": [F("IRSTCI01JPM156N"), F("IRSTCB01JPM156N")],
        "BoC": [F("IRSTCI01CAM156N"), F("IRSTCB01CAM156N")],
    })


def au_10y_yield():
    """Australian 10-year government bond yield: RBA Table F2 (current), with the
    OECD series on FRED for the years before the RBA table starts."""
    recent = None
    for table, sid in (("f2", "FCMYGBAG10D"), ("f2.1", "FCMYGBAG10")):
        try:
            recent = to_monthly(rba(table, sid))
            break
        except Exception as e:  # noqa: BLE001
            print(f"        AU 10y: RBA {table}/{sid} failed ({e})")
    if recent is None:
        raise RuntimeError("RBA 10-year yield unavailable")
    try:
        old = [(d, v) for d, v in to_monthly(fred("IRLTLT01AUM156N")) if d < recent[0][0]]
        note = None
    except Exception as e:  # noqa: BLE001
        print(f"        AU 10y: older history unavailable ({e})")
        old, note = [], f"History starts {recent[0][0].year} (older data unavailable)"
    return old + recent, note


def us_10y_yield():
    return to_monthly(first_working(lambda: fred("DGS10"), lambda: fred("GS10")))


def global_10y_yield():
    """Unweighted average of 10-year government bond yields in six developed markets."""
    F = lambda sid: (sid, lambda: fred(sid))  # noqa: E731
    return basket_average({
        "US": [("DGS10", lambda: fred("DGS10")), F("GS10")],
        "Euro area": [("ECB AAA 10y", ecb_euro_10y), F("IRLTLT01DEM156N")],
        "UK": [F("IRLTLT01GBM156N")],
        "Japan": [F("IRLTLT01JPM156N")],
        "Canada": [F("IRLTLT01CAM156N")],
        "Australia": [("RBA/OECD", lambda: au_10y_yield()[0])],
    })

# ----------------------------------------------------------------------------
# Indicator / region configuration
# ----------------------------------------------------------------------------

REGIONS = [
    {"id": "au", "name": "Australia"},
    {"id": "us", "name": "United States"},
    {"id": "world", "name": "Global"},
]

INDICATORS = [
    {"id": "shares", "name": "Share market", "sub": "Headline index, price only (dividends excluded)", "unit": "pts", "dp": 0, "kind": "level"},
    {"id": "bonds", "name": "10-year government bond yield", "sub": "What governments pay to borrow for 10 years", "unit": "%", "dp": 2, "kind": "rate"},
    {"id": "cash", "name": "Cash rate", "sub": "Central bank policy interest rate", "unit": "%", "dp": 2, "kind": "rate"},
    {"id": "inflation", "name": "Inflation", "sub": "Annual change in consumer prices", "unit": "%", "dp": 1, "kind": "rate"},
    {"id": "gdp", "name": "GDP growth", "sub": "Real GDP compared with a year earlier", "unit": "%", "dp": 1, "kind": "rate"},
    {"id": "unemployment", "name": "Unemployment", "sub": "Share of the labour force without work", "unit": "%", "dp": 1, "kind": "rate"},
]


def sources():
    """(indicator, region) -> definition. fetch() returns a series, or (series, note)."""
    S = {}
    # --- Australia ---------------------------------------------------------
    S[("inflation", "au")] = dict(
        fetch=lambda: yoy(rba("g1", "GCPIAG"), 4), freq="quarterly",
        label="CPI, year-ended % change (calculated from the RBA's CPI index)",
        src="RBA Table G1 (ABS data)", url="https://www.rba.gov.au/statistics/tables/#prices-inflation")
    S[("cash", "au")] = dict(
        fetch=rba_cash_rate_target, freq="daily",
        label="RBA cash rate target (current target, and month-end history)",
        src="RBA Table A2", url="https://www.rba.gov.au/statistics/cash-rate/")
    S[("bonds", "au")] = dict(
        fetch=au_10y_yield, freq="daily",
        label="Australian Government 10-year bond yield (RBA; OECD data before 2013)",
        src="RBA Table F2", url="https://www.rba.gov.au/statistics/tables/#interest-rates")
    S[("gdp", "au")] = dict(
        fetch=lambda: yoy(rba("h1", "GGDPCVGDP"), 4), freq="quarterly",
        label="GDP, chain volume, year-ended % change (calculated)",
        src="RBA Table H1 (ABS data)", url="https://www.rba.gov.au/statistics/tables/#output-and-income")
    S[("unemployment", "au")] = dict(
        fetch=lambda: rba("h5", "GLFSURSA"), freq="monthly",
        label="Unemployment rate, seasonally adjusted", src="RBA Table H5 (ABS data)",
        url="https://www.rba.gov.au/statistics/tables/#labour-market")
    S[("shares", "au")] = dict(
        fetch=lambda: yahoo("^AXJO"), freq="daily",
        label="S&P/ASX 200", src="Yahoo Finance (unofficial feed)", url="https://finance.yahoo.com/quote/%5EAXJO/")
    # --- United States -----------------------------------------------------
    S[("inflation", "us")] = dict(
        fetch=lambda: yoy(fred("CPIAUCNS"), 12), freq="monthly",
        label="CPI-U, all items, year-ended % change (calculated)", src="FRED / US BLS",
        url="https://fred.stlouisfed.org/series/CPIAUCNS")
    S[("cash", "us")] = dict(
        fetch=lambda: fred("FEDFUNDS"), freq="monthly",
        label="Federal funds effective rate (monthly average)", src="FRED / Federal Reserve",
        url="https://fred.stlouisfed.org/series/FEDFUNDS")
    S[("bonds", "us")] = dict(
        fetch=us_10y_yield, freq="daily",
        label="US Treasury 10-year constant maturity yield", src="FRED / Federal Reserve",
        url="https://fred.stlouisfed.org/series/DGS10")
    S[("gdp", "us")] = dict(
        fetch=lambda: yoy(quarter_end(fred("GDPC1")), 4), freq="quarterly",
        label="Real GDP, year-ended % change (calculated)", src="FRED / US BEA",
        url="https://fred.stlouisfed.org/series/GDPC1")
    S[("unemployment", "us")] = dict(
        fetch=lambda: fred("UNRATE"), freq="monthly",
        label="Unemployment rate, seasonally adjusted", src="FRED / US BLS",
        url="https://fred.stlouisfed.org/series/UNRATE")
    S[("shares", "us")] = dict(
        fetch=lambda: yahoo("^GSPC"), freq="daily",
        label="S&P 500", src="Yahoo Finance (unofficial feed)", url="https://finance.yahoo.com/quote/%5EGSPC/")
    # --- Global ------------------------------------------------------------
    S[("inflation", "world")] = dict(
        fetch=lambda: worldbank("WLD", "FP.CPI.TOTL.ZG"), freq="annual",
        label="World consumer price inflation, annual %", src="World Bank",
        url="https://data.worldbank.org/indicator/FP.CPI.TOTL.ZG?locations=1W")
    S[("cash", "world")] = dict(
        fetch=major_central_banks_avg, freq="monthly",
        label="Average policy or overnight rate of five major central banks",
        src="FRED (Fed, ECB, BoE, BoJ, BoC)", url="https://fred.stlouisfed.org/")
    S[("bonds", "world")] = dict(
        fetch=global_10y_yield, freq="monthly",
        label="Unweighted average of 10-year government yields: US, euro area, UK, Japan, Canada, Australia",
        src="FRED, ECB, RBA", url="https://fred.stlouisfed.org/")
    S[("gdp", "world")] = dict(
        fetch=lambda: worldbank("WLD", "NY.GDP.MKTP.KD.ZG"), freq="annual",
        label="World real GDP growth, annual %", src="World Bank",
        url="https://data.worldbank.org/indicator/NY.GDP.MKTP.KD.ZG?locations=1W")
    S[("unemployment", "world")] = dict(
        fetch=lambda: worldbank("WLD", "SL.UEM.TOTL.ZS"), freq="annual",
        label="World unemployment rate (ILO modelled estimate)", src="World Bank",
        url="https://data.worldbank.org/indicator/SL.UEM.TOTL.ZS?locations=1W")
    S[("shares", "world")] = dict(
        fetch=lambda: yahoo("ACWI"), freq="daily",
        label="MSCI ACWI, tracked by the iShares ACWI ETF (USD, from 2008)",
        src="Yahoo Finance (unofficial feed)", url="https://finance.yahoo.com/quote/ACWI/")
    return S

# ----------------------------------------------------------------------------
# Context calculations
# ----------------------------------------------------------------------------

def build_cell(series, kind, freq):
    pts = sorted((d, v) for d, v in series if v is not None)
    if not pts:
        raise RuntimeError("no data")
    # Keep only the last HISTORY_YEARS years: this drives the low, high and percentile
    cutoff = pts[-1][0] - dt.timedelta(days=int(365.25 * HISTORY_YEARS))
    s = [p for p in pts if p[0] > cutoff]
    if len(s) < 8:
        raise RuntimeError("not enough history")
    ld, lv = s[-1]
    tail = s[-9:]
    gaps = sorted((tail[i][0] - tail[i - 1][0]).days for i in range(1, len(tail)))
    spacing = gaps[len(gaps) // 2]
    # How close a reading must be to "a year ago" to count. Generous enough to
    # cope with one missing month (e.g. US CPI for October 2025).
    tol = max(20, int(spacing * 1.6))
    target = ld - dt.timedelta(days=365)
    ago = min(s, key=lambda x: abs((x[0] - target).days))
    if abs((ago[0] - target).days) > tol:
        ago = None

    low = min(s, key=lambda x: x[1])
    high = max(s, key=lambda x: x[1])
    below = sum(1 for _, v in s if v < lv)
    equal = sum(1 for _, v in s if v == lv)
    pct = (below + 0.5 * equal) / len(s) * 100

    if spacing > 300:                      # annual series
        recent = s[-8:]
    else:
        start = ago[0] if ago else ld - dt.timedelta(days=365)
        recent = [p for p in s if p[0] >= start]
        if len(recent) < 5:
            recent = s[-8:]

    cell = {
        "value": round(lv, 4), "as_at": ld.isoformat(), "freq": freq,
        "ago": {"value": round(ago[1], 4), "date": ago[0].isoformat()} if ago else None,
        "low": {"value": round(low[1], 4), "date": low[0].isoformat()},
        "high": {"value": round(high[1], 4), "date": high[0].isoformat()},
        "pct": round(pct, 1), "since": s[0][0].year, "n": len(s),
        "recent": [[d.isoformat(), round(v, 4)] for d, v in recent],
    }
    if kind == "level":
        cell["ret12"] = round((lv / ago[1] - 1) * 100, 2) if ago else None
        cell["from_high"] = round((lv / high[1] - 1) * 100, 2)
    return cell

# ----------------------------------------------------------------------------
# Sample (synthetic) series so the layout can be previewed
# ----------------------------------------------------------------------------

def sample_series(ind, region, freq):
    rnd = random.Random(f"{ind}-{region}")
    start = dt.date(TODAY.year - HISTORY_YEARS - 1, 1, 31)
    step = {"quarterly": 3, "monthly": 1, "annual": 12, "daily": 1}[freq]
    out, d = [], start
    base = {"inflation": 3.0, "cash": 4.0, "gdp": 2.5, "unemployment": 6.0, "bonds": 4.5, "shares": 1000.0}[ind]
    v = base
    while d <= TODAY:
        if ind == "shares":
            v *= 1 + rnd.gauss(0.007, 0.04)
        else:
            v += rnd.gauss(0, 0.25 * math.sqrt(step)) + (base - v) * 0.04
            v = max(v, 0.05 if ind != "gdp" else -8)
        out.append((d, v))
        y, m = d.year, d.month + step
        y += (m - 1) // 12
        m = (m - 1) % 12 + 1
        d = month_end(y, m)
    return out

# ----------------------------------------------------------------------------
# Main
# ----------------------------------------------------------------------------

def load_previous():
    p = DOCS / "data.json"
    if p.exists():
        try:
            return json.loads(p.read_text())
        except Exception:  # noqa: BLE001
            return {}
    return {}


def main():
    check = "--check" in sys.argv
    sample = "--sample" in sys.argv
    prev = load_previous().get("cells", {})
    cells, failures = {}, []
    S = sources()

    for ind in INDICATORS:
        for reg in REGIONS:
            key = f"{ind['id']}.{reg['id']}"
            d = S[(ind["id"], reg["id"])]
            try:
                if sample:
                    series, note = sample_series(ind["id"], reg["id"], d["freq"]), None
                else:
                    res = d["fetch"]()
                    series, note = res if isinstance(res, tuple) else (res, None)
                cell = build_cell(series, ind["kind"], d["freq"])
                cell.update(label=d["label"], source=d["src"], url=d["url"])
                if note:
                    cell["note"] = note
                cells[key] = cell
                print(f"  ok    {key:22s} {cell['value']:>10} as at {cell['as_at']}")
            except Exception as e:  # noqa: BLE001
                failures.append(f"{key}: {e}")
                print(f"  FAIL  {key:22s} {e}")
                old = prev.get(key)
                if old and not old.get("error"):
                    old["stale"] = True
                    cells[key] = old
                else:
                    cells[key] = {"error": str(e), "label": d["label"], "source": d["src"], "url": d["url"]}

    payload = {
        "generated_at": dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds"),
        "sample": sample, "failures": failures,
        "regions": REGIONS, "indicators": INDICATORS, "cells": cells,
    }
    print(f"\n{len(cells) - len(failures)}/{len(cells)} series refreshed.")
    if not check:
        DOCS.mkdir(exist_ok=True)
        text = json.dumps(payload, indent=1)
        (DOCS / "data.json").write_text(text)
        (DOCS / "data.js").write_text("window.MARKET_DATA = " + text + ";\n")
        print("Wrote docs/data.js and docs/data.json")
    if failures and not sample:
        sys.exit(3)


if __name__ == "__main__":
    main()
