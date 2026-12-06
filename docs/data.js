window.MARKET_DATA = {
 "generated_at": "2026-12-06T20:37:31+00:00",
 "sample": false,
 "failures": [],
 "regions": [
  {
   "id": "au",
   "name": "Australia"
  },
  {
   "id": "us",
   "name": "United States"
  },
  {
   "id": "world",
   "name": "Global"
  }
 ],
 "indicators": [
  {
   "id": "inflation",
   "name": "Inflation",
   "sub": "Annual change in consumer prices",
   "unit": "%",
   "dp": 1,
   "kind": "rate"
  },
  {
   "id": "cash",
   "name": "Cash rate",
   "sub": "Central bank policy interest rate",
   "unit": "%",
   "dp": 2,
   "kind": "rate"
  },
  {
   "id": "bonds",
   "name": "10-year government bond yield",
   "sub": "What governments pay to borrow for 10 years",
   "unit": "%",
   "dp": 2,
   "kind": "rate"
  },
  {
   "id": "gdp",
   "name": "GDP growth",
   "sub": "Real GDP compared with a year earlier",
   "unit": "%",
   "dp": 1,
   "kind": "rate"
  },
  {
   "id": "unemployment",
   "name": "Unemployment",
   "sub": "Share of the labour force without work",
   "unit": "%",
   "dp": 1,
   "kind": "rate"
  },
  {
   "id": "shares",
   "name": "Share market",
   "sub": "Headline index, price only (dividends excluded)",
   "unit": "pts",
   "dp": 0,
   "kind": "level"
  }
 ],
 "cells": {
  "inflation.au": {
   "value": 3.9206,
   "as_at": "2026-09-30",
   "freq": "quarterly",
   "ago": {
    "value": 3.2188,
    "date": "2025-09-30"
   },
   "low": {
    "value": -0.3262,
    "date": "2020-06-30"
   },
   "high": {
    "value": 8.6327,
    "date": "1990-03-31"
   },
   "pct": 82.0,
   "since": 1990,
   "n": 147,
   "recent": [
    [
     "2025-09-30",
     3.2188
    ],
    [
     "2025-12-31",
     3.6257
    ],
    [
     "2026-03-31",
     4.0942
    ],
    [
     "2026-06-30",
     3.9419
    ],
    [
     "2026-09-30",
     3.9206
    ]
   ],
   "label": "CPI, year-ended % change (calculated from the RBA's CPI index)",
   "source": "RBA Table G1 (ABS data)",
   "url": "https://www.rba.gov.au/statistics/tables/#prices-inflation"
  },
  "inflation.us": {
   "value": 3.9135,
   "as_at": "2026-10-01",
   "freq": "monthly",
   "ago": null,
   "low": {
    "value": -2.0972,
    "date": "2009-07-01"
   },
   "high": {
    "value": 9.0598,
    "date": "2022-06-01"
   },
   "pct": 85.1,
   "since": 1990,
   "n": 441,
   "recent": [
    [
     "2025-11-01",
     2.6794
    ],
    [
     "2025-12-01",
     2.7135
    ],
    [
     "2026-01-01",
     3.0567
    ],
    [
     "2026-02-01",
     2.869
    ],
    [
     "2026-03-01",
     3.4884
    ],
    [
     "2026-04-01",
     4.1342
    ],
    [
     "2026-05-01",
     4.4664
    ],
    [
     "2026-06-01",
     3.8844
    ],
    [
     "2026-07-01",
     3.5209
    ],
    [
     "2026-08-01",
     3.6936
    ],
    [
     "2026-09-01",
     4.0015
    ],
    [
     "2026-10-01",
     3.9135
    ]
   ],
   "label": "CPI-U, all items, year-ended % change (calculated)",
   "source": "FRED / US BLS",
   "url": "https://fred.stlouisfed.org/series/CPIAUCNS"
  },
  "inflation.world": {
   "value": 3.0414,
   "as_at": "2025-12-31",
   "freq": "annual",
   "ago": {
    "value": 3.0145,
    "date": "2024-12-31"
   },
   "low": {
    "value": 1.437,
    "date": "2015-12-31"
   },
   "high": {
    "value": 10.2479,
    "date": "1994-12-31"
   },
   "pct": 34.7,
   "since": 1990,
   "n": 36,
   "recent": [
    [
     "2018-12-31",
     2.4508
    ],
    [
     "2019-12-31",
     2.2168
    ],
    [
     "2020-12-31",
     1.9198
    ],
    [
     "2021-12-31",
     3.4677
    ],
    [
     "2022-12-31",
     8.0028
    ],
    [
     "2023-12-31",
     5.7332
    ],
    [
     "2024-12-31",
     3.0145
    ],
    [
     "2025-12-31",
     3.0414
    ]
   ],
   "label": "World consumer price inflation, annual %",
   "source": "World Bank",
   "url": "https://data.worldbank.org/indicator/FP.CPI.TOTL.ZG?locations=1W"
  },
  "cash.au": {
   "value": 4.85,
   "as_at": "2026-12-06",
   "freq": "daily",
   "ago": {
    "value": 3.6,
    "date": "2025-11-30"
   },
   "low": {
    "value": 0.1,
    "date": "2020-11-30"
   },
   "high": {
    "value": 14.0,
    "date": "1990-08-31"
   },
   "pct": 60.9,
   "since": 1990,
   "n": 437,
   "recent": [
    [
     "2025-11-30",
     3.6
    ],
    [
     "2025-12-31",
     3.6
    ],
    [
     "2026-01-31",
     3.6
    ],
    [
     "2026-02-28",
     3.85
    ],
    [
     "2026-03-31",
     4.1
    ],
    [
     "2026-04-30",
     4.1
    ],
    [
     "2026-05-31",
     4.35
    ],
    [
     "2026-06-30",
     4.35
    ],
    [
     "2026-07-31",
     4.35
    ],
    [
     "2026-08-31",
     4.35
    ],
    [
     "2026-09-30",
     4.6
    ],
    [
     "2026-10-31",
     4.6
    ],
    [
     "2026-11-30",
     4.85
    ],
    [
     "2026-12-06",
     4.85
    ]
   ],
   "label": "RBA cash rate target (current target, and month-end history)",
   "source": "RBA Table A2",
   "url": "https://www.rba.gov.au/statistics/cash-rate/"
  },
  "cash.us": {
   "value": 3.88,
   "as_at": "2026-11-01",
   "freq": "monthly",
   "ago": {
    "value": 3.88,
    "date": "2025-11-01"
   },
   "low": {
    "value": 0.05,
    "date": "2020-04-01"
   },
   "high": {
    "value": 8.29,
    "date": "1990-06-01"
   },
   "pct": 60.2,
   "since": 1990,
   "n": 443,
   "recent": [
    [
     "2025-11-01",
     3.88
    ],
    [
     "2025-12-01",
     3.72
    ],
    [
     "2026-01-01",
     3.64
    ],
    [
     "2026-02-01",
     3.64
    ],
    [
     "2026-03-01",
     3.64
    ],
    [
     "2026-04-01",
     3.64
    ],
    [
     "2026-05-01",
     3.63
    ],
    [
     "2026-06-01",
     3.63
    ],
    [
     "2026-07-01",
     3.63
    ],
    [
     "2026-08-01",
     3.63
    ],
    [
     "2026-09-01",
     3.75
    ],
    [
     "2026-10-01",
     3.88
    ],
    [
     "2026-11-01",
     3.88
    ]
   ],
   "label": "Federal funds effective rate (monthly average)",
   "source": "FRED / Federal Reserve",
   "url": "https://fred.stlouisfed.org/series/FEDFUNDS"
  },
  "cash.world": {
   "value": 2.7721,
   "as_at": "2026-12-31",
   "freq": "monthly",
   "ago": {
    "value": 2.4508,
    "date": "2025-12-31"
   },
   "low": {
    "value": -0.0462,
    "date": "2021-04-30"
   },
   "high": {
    "value": 4.5121,
    "date": "2000-11-30"
   },
   "pct": 76.1,
   "since": 2000,
   "n": 324,
   "recent": [
    [
     "2025-12-31",
     2.4508
    ],
    [
     "2026-01-31",
     2.4688
    ],
    [
     "2026-02-28",
     2.4697
    ],
    [
     "2026-03-31",
     2.4707
    ],
    [
     "2026-04-30",
     2.4717
    ],
    [
     "2026-05-31",
     2.4664
    ],
    [
     "2026-06-30",
     2.5444
    ],
    [
     "2026-07-31",
     2.5709
    ],
    [
     "2026-08-31",
     2.5675
    ],
    [
     "2026-09-30",
     2.6602
    ],
    [
     "2026-10-31",
     2.7219
    ],
    [
     "2026-11-30",
     2.772
    ],
    [
     "2026-12-31",
     2.7721
    ]
   ],
   "label": "Average policy or overnight rate of five major central banks",
   "source": "FRED (Fed, ECB, BoE, BoJ, BoC)",
   "url": "https://fred.stlouisfed.org/",
   "note": "Average of Fed, ECB, BoE, BoJ, BoC"
  },
  "bonds.au": {
   "value": 4.917,
   "as_at": "2026-12-02",
   "freq": "daily",
   "ago": {
    "value": 4.511,
    "date": "2025-11-28"
   },
   "low": {
    "value": 0.755,
    "date": "2020-03-31"
   },
   "high": {
    "value": 13.78,
    "date": "1990-04-01"
   },
   "pct": 41.7,
   "since": 1990,
   "n": 445,
   "recent": [
    [
     "2025-11-28",
     4.511
    ],
    [
     "2025-12-31",
     4.74
    ],
    [
     "2026-01-30",
     4.799
    ],
    [
     "2026-02-27",
     4.646
    ],
    [
     "2026-03-31",
     4.972
    ],
    [
     "2026-04-30",
     5.067
    ],
    [
     "2026-05-29",
     4.838
    ],
    [
     "2026-06-30",
     4.734
    ],
    [
     "2026-07-31",
     4.942
    ],
    [
     "2026-08-31",
     5.085
    ],
    [
     "2026-09-30",
     5.344
    ],
    [
     "2026-10-30",
     5.115
    ],
    [
     "2026-11-30",
     4.852
    ],
    [
     "2026-12-02",
     4.917
    ]
   ],
   "label": "Australian Government 10-year bond yield (RBA; OECD data before 2013)",
   "source": "RBA Table F2",
   "url": "https://www.rba.gov.au/statistics/tables/#interest-rates"
  },
  "bonds.us": {
   "value": 5.08,
   "as_at": "2026-12-03",
   "freq": "daily",
   "ago": {
    "value": 4.02,
    "date": "2025-11-28"
   },
   "low": {
    "value": 0.55,
    "date": "2020-07-31"
   },
   "high": {
    "value": 9.04,
    "date": "1990-04-30"
   },
   "pct": 69.4,
   "since": 1990,
   "n": 444,
   "recent": [
    [
     "2025-11-28",
     4.02
    ],
    [
     "2025-12-31",
     4.18
    ],
    [
     "2026-01-30",
     4.26
    ],
    [
     "2026-02-27",
     3.97
    ],
    [
     "2026-03-31",
     4.3
    ],
    [
     "2026-04-30",
     4.4
    ],
    [
     "2026-05-29",
     4.45
    ],
    [
     "2026-06-30",
     4.44
    ],
    [
     "2026-07-31",
     4.75
    ],
    [
     "2026-08-31",
     4.75
    ],
    [
     "2026-09-30",
     5.29
    ],
    [
     "2026-10-30",
     4.94
    ],
    [
     "2026-11-30",
     4.93
    ],
    [
     "2026-12-03",
     5.08
    ]
   ],
   "label": "US Treasury 10-year constant maturity yield",
   "source": "FRED / Federal Reserve",
   "url": "https://fred.stlouisfed.org/series/DGS10"
  },
  "bonds.world": {
   "value": 4.2125,
   "as_at": "2026-12-31",
   "freq": "monthly",
   "ago": {
    "value": 3.633,
    "date": "2025-12-31"
   },
   "low": {
    "value": 0.2702,
    "date": "2020-07-31"
   },
   "high": {
    "value": 4.6154,
    "date": "2007-06-30"
   },
   "pct": 94.2,
   "since": 2004,
   "n": 268,
   "recent": [
    [
     "2025-12-31",
     3.633
    ],
    [
     "2026-01-31",
     3.676
    ],
    [
     "2026-02-28",
     3.5289
    ],
    [
     "2026-03-31",
     3.8053
    ],
    [
     "2026-04-30",
     3.8967
    ],
    [
     "2026-05-31",
     3.9063
    ],
    [
     "2026-06-30",
     3.8307
    ],
    [
     "2026-07-31",
     4.0314
    ],
    [
     "2026-08-31",
     4.1342
    ],
    [
     "2026-09-30",
     4.3984
    ],
    [
     "2026-10-31",
     4.2315
    ],
    [
     "2026-11-30",
     4.1767
    ],
    [
     "2026-12-31",
     4.2125
    ]
   ],
   "label": "Unweighted average of 10-year government yields: US, euro area, UK, Japan, Canada, Australia",
   "source": "FRED, ECB, RBA",
   "url": "https://fred.stlouisfed.org/",
   "note": "Average of US, Euro area, UK, Japan, Canada, Australia"
  },
  "gdp.au": {
   "value": 1.9092,
   "as_at": "2026-09-30",
   "freq": "quarterly",
   "ago": {
    "value": 2.4261,
    "date": "2025-09-30"
   },
   "low": {
    "value": -5.9912,
    "date": "2020-06-30"
   },
   "high": {
    "value": 10.3318,
    "date": "2021-06-30"
   },
   "pct": 20.7,
   "since": 1990,
   "n": 147,
   "recent": [
    [
     "2025-09-30",
     2.4261
    ],
    [
     "2025-12-31",
     2.5334
    ],
    [
     "2026-03-31",
     2.333
    ],
    [
     "2026-06-30",
     1.991
    ],
    [
     "2026-09-30",
     1.9092
    ]
   ],
   "label": "GDP, chain volume, year-ended % change (calculated)",
   "source": "RBA Table H1 (ABS data)",
   "url": "https://www.rba.gov.au/statistics/tables/#output-and-income"
  },
  "gdp.us": {
   "value": 2.2902,
   "as_at": "2026-09-30",
   "freq": "quarterly",
   "ago": {
    "value": 2.6007,
    "date": "2025-09-30"
   },
   "low": {
    "value": -7.3986,
    "date": "2020-06-30"
   },
   "high": {
    "value": 12.5594,
    "date": "2021-06-30"
   },
   "pct": 39.1,
   "since": 1990,
   "n": 147,
   "recent": [
    [
     "2025-09-30",
     2.6007
    ],
    [
     "2025-12-31",
     2.046
    ],
    [
     "2026-03-31",
     2.6392
    ],
    [
     "2026-06-30",
     2.1916
    ],
    [
     "2026-09-30",
     2.2902
    ]
   ],
   "label": "Real GDP, year-ended % change (calculated)",
   "source": "FRED / US BEA",
   "url": "https://fred.stlouisfed.org/series/GDPC1"
  },
  "gdp.world": {
   "value": 2.9213,
   "as_at": "2025-12-31",
   "freq": "annual",
   "ago": {
    "value": 2.9,
    "date": "2024-12-31"
   },
   "low": {
    "value": -2.8862,
    "date": "2020-12-31"
   },
   "high": {
    "value": 6.4851,
    "date": "2021-12-31"
   },
   "pct": 45.8,
   "since": 1990,
   "n": 36,
   "recent": [
    [
     "2018-12-31",
     3.2866
    ],
    [
     "2019-12-31",
     2.6803
    ],
    [
     "2020-12-31",
     -2.8862
    ],
    [
     "2021-12-31",
     6.4851
    ],
    [
     "2022-12-31",
     3.44
    ],
    [
     "2023-12-31",
     2.8594
    ],
    [
     "2024-12-31",
     2.9
    ],
    [
     "2025-12-31",
     2.9213
    ]
   ],
   "label": "World real GDP growth, annual %",
   "source": "World Bank",
   "url": "https://data.worldbank.org/indicator/NY.GDP.MKTP.KD.ZG?locations=1W"
  },
  "unemployment.au": {
   "value": 4.9,
   "as_at": "2026-10-31",
   "freq": "monthly",
   "ago": {
    "value": 4.3,
    "date": "2025-10-31"
   },
   "low": {
    "value": 3.4,
    "date": "2022-10-31"
   },
   "high": {
    "value": 11.2,
    "date": "1992-12-31"
   },
   "pct": 22.3,
   "since": 1990,
   "n": 442,
   "recent": [
    [
     "2025-10-31",
     4.3
    ],
    [
     "2025-11-30",
     4.3
    ],
    [
     "2025-12-31",
     4.1
    ],
    [
     "2026-01-31",
     4.1
    ],
    [
     "2026-02-28",
     4.3
    ],
    [
     "2026-03-31",
     4.3
    ],
    [
     "2026-04-30",
     4.5
    ],
    [
     "2026-05-31",
     4.4
    ],
    [
     "2026-06-30",
     4.5
    ],
    [
     "2026-07-31",
     4.5
    ],
    [
     "2026-08-31",
     4.7
    ],
    [
     "2026-09-30",
     4.7
    ],
    [
     "2026-10-31",
     4.9
    ]
   ],
   "label": "Unemployment rate, seasonally adjusted",
   "source": "RBA Table H5 (ABS data)",
   "url": "https://www.rba.gov.au/statistics/tables/#labour-market"
  },
  "unemployment.us": {
   "value": 4.0,
   "as_at": "2026-11-01",
   "freq": "monthly",
   "ago": {
    "value": 4.5,
    "date": "2025-11-01"
   },
   "low": {
    "value": 3.4,
    "date": "2023-04-01"
   },
   "high": {
    "value": 14.8,
    "date": "2020-04-01"
   },
   "pct": 13.8,
   "since": 1990,
   "n": 442,
   "recent": [
    [
     "2025-11-01",
     4.5
    ],
    [
     "2025-12-01",
     4.4
    ],
    [
     "2026-01-01",
     4.3
    ],
    [
     "2026-02-01",
     4.4
    ],
    [
     "2026-03-01",
     4.3
    ],
    [
     "2026-04-01",
     4.3
    ],
    [
     "2026-05-01",
     4.3
    ],
    [
     "2026-06-01",
     4.2
    ],
    [
     "2026-07-01",
     4.1
    ],
    [
     "2026-08-01",
     4.1
    ],
    [
     "2026-09-01",
     4.2
    ],
    [
     "2026-10-01",
     4.1
    ],
    [
     "2026-11-01",
     4.0
    ]
   ],
   "label": "Unemployment rate, seasonally adjusted",
   "source": "FRED / US BLS",
   "url": "https://fred.stlouisfed.org/series/UNRATE"
  },
  "unemployment.world": {
   "value": 4.7913,
   "as_at": "2025-12-31",
   "freq": "annual",
   "ago": {
    "value": 4.8063,
    "date": "2024-12-31"
   },
   "low": {
    "value": 4.7913,
    "date": "2025-12-31"
   },
   "high": {
    "value": 6.5877,
    "date": "2020-12-31"
   },
   "pct": 1.4,
   "since": 1991,
   "n": 35,
   "recent": [
    [
     "2018-12-31",
     5.7595
    ],
    [
     "2019-12-31",
     5.5885
    ],
    [
     "2020-12-31",
     6.5877
    ],
    [
     "2021-12-31",
     6.0456
    ],
    [
     "2022-12-31",
     5.2346
    ],
    [
     "2023-12-31",
     4.8499
    ],
    [
     "2024-12-31",
     4.8063
    ],
    [
     "2025-12-31",
     4.7913
    ]
   ],
   "label": "World unemployment rate (ILO modelled estimate)",
   "source": "World Bank",
   "url": "https://data.worldbank.org/indicator/SL.UEM.TOTL.ZS?locations=1W"
  },
  "shares.au": {
   "value": 9161.9,
   "as_at": "2026-12-04",
   "freq": "daily",
   "ago": {
    "value": 8714.2998,
    "date": "2025-11-30"
   },
   "low": {
    "value": 1536.5,
    "date": "1992-12-31"
   },
   "high": {
    "value": 9198.5996,
    "date": "2026-01-31"
   },
   "pct": 99.4,
   "since": 1992,
   "n": 410,
   "recent": [
    [
     "2025-11-30",
     8714.2998
    ],
    [
     "2025-12-31",
     8869.0996
    ],
    [
     "2026-01-31",
     9198.5996
    ],
    [
     "2026-02-28",
     8481.7998
    ],
    [
     "2026-03-31",
     8665.7998
    ],
    [
     "2026-04-30",
     8731.7002
    ],
    [
     "2026-05-31",
     8778.7002
    ],
    [
     "2026-06-30",
     8976.7998
    ],
    [
     "2026-07-31",
     9076.0
    ],
    [
     "2026-08-31",
     8789.2998
    ],
    [
     "2026-09-30",
     8908.0996
    ],
    [
     "2026-10-31",
     8929.0
    ],
    [
     "2026-11-30",
     9161.9004
    ],
    [
     "2026-12-04",
     9161.9
    ]
   ],
   "ret12": 5.14,
   "from_high": -0.4,
   "label": "S&P/ASX 200",
   "source": "Yahoo Finance (unofficial feed)",
   "url": "https://finance.yahoo.com/quote/%5EAXJO/"
  },
  "shares.us": {
   "value": 7297.07,
   "as_at": "2026-12-04",
   "freq": "daily",
   "ago": {
    "value": 6878.8799,
    "date": "2025-12-01"
   },
   "low": {
    "value": 181.18,
    "date": "1984-12-01"
   },
   "high": {
    "value": 7686.1401,
    "date": "2026-06-01"
   },
   "pct": 97.9,
   "since": 1984,
   "n": 170,
   "recent": [
    [
     "2025-12-01",
     6878.8799
    ],
    [
     "2026-03-01",
     7580.0601
    ],
    [
     "2026-06-01",
     7686.1401
    ],
    [
     "2026-09-01",
     7344.73
    ],
    [
     "2026-12-01",
     7297.0698
    ],
    [
     "2026-12-04",
     7297.07
    ]
   ],
   "ret12": 6.08,
   "from_high": -5.06,
   "label": "S&P 500",
   "source": "Yahoo Finance (unofficial feed)",
   "url": "https://finance.yahoo.com/quote/%5EGSPC/"
  },
  "shares.world": {
   "value": 151.38,
   "as_at": "2026-12-04",
   "freq": "daily",
   "ago": {
    "value": 141.49,
    "date": "2025-12-01"
   },
   "low": {
    "value": 25.94,
    "date": "2009-02-01"
   },
   "high": {
    "value": 160.68,
    "date": "2026-08-01"
   },
   "pct": 95.8,
   "since": 2008,
   "n": 226,
   "recent": [
    [
     "2025-12-01",
     141.49
    ],
    [
     "2026-01-01",
     145.5
    ],
    [
     "2026-02-01",
     147.38
    ],
    [
     "2026-03-01",
     138.37
    ],
    [
     "2026-04-01",
     151.54
    ],
    [
     "2026-05-01",
     158.54
    ],
    [
     "2026-06-01",
     156.97
    ],
    [
     "2026-07-01",
     156.43
    ],
    [
     "2026-08-01",
     160.68
    ],
    [
     "2026-09-01",
     158.77
    ],
    [
     "2026-10-01",
     156.04
    ],
    [
     "2026-11-01",
     151.55
    ],
    [
     "2026-12-01",
     151.38
    ],
    [
     "2026-12-04",
     151.38
    ]
   ],
   "ret12": 6.99,
   "from_high": -5.79,
   "label": "MSCI ACWI, tracked by the iShares ACWI ETF (USD, from 2008)",
   "source": "Yahoo Finance (unofficial feed)",
   "url": "https://finance.yahoo.com/quote/ACWI/"
  }
 }
};
