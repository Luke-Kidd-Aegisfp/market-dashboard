window.MARKET_DATA = {
 "generated_at": "2026-12-04T05:11:35+00:00",
 "sample": false,
 "failures": [
  "inflation.us: GET failed: https://fred.stlouisfed.org/graph/fredgraph.csv?id=CPIAUCNS (The read operation timed out)",
  "inflation.world: GET failed: https://www.imf.org/external/datamapper/api/v1/PCPIPCH/WEOWORLD (HTTP Error 403: Forbidden)",
  "cash.us: GET failed: https://fred.stlouisfed.org/graph/fredgraph.csv?id=FEDFUNDS (The read operation timed out)",
  "cash.world: fewer than 3 central bank series available",
  "gdp.us: GET failed: https://fred.stlouisfed.org/graph/fredgraph.csv?id=GDPC1 (The read operation timed out)",
  "gdp.world: GET failed: https://www.imf.org/external/datamapper/api/v1/NGDP_RPCH/WEOWORLD (HTTP Error 403: Forbidden)",
  "unemployment.us: GET failed: https://fred.stlouisfed.org/graph/fredgraph.csv?id=UNRATE (The read operation timed out)"
 ],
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
   "value": 3.9821,
   "as_at": "2026-11-30",
   "freq": "monthly",
   "ago": {
    "value": 2.9997,
    "date": "2025-11-30"
   },
   "low": {
    "value": 1.0283,
    "date": "1997-04-30"
   },
   "high": {
    "value": 5.314,
    "date": "1999-11-30"
   },
   "pct": 86.1,
   "since": 1990,
   "n": 443,
   "recent": [
    [
     "2025-11-30",
     2.9997
    ],
    [
     "2025-12-31",
     3.4771
    ],
    [
     "2026-01-31",
     3.6479
    ],
    [
     "2026-02-28",
     3.8081
    ],
    [
     "2026-03-31",
     3.6841
    ],
    [
     "2026-04-30",
     3.5544
    ],
    [
     "2026-05-31",
     4.0288
    ],
    [
     "2026-06-30",
     3.9392
    ],
    [
     "2026-07-31",
     3.9661
    ],
    [
     "2026-08-31",
     4.1788
    ],
    [
     "2026-09-30",
     4.2257
    ],
    [
     "2026-10-31",
     4.3111
    ],
    [
     "2026-11-30",
     3.9821
    ]
   ],
   "label": "CPI-U, all items, year-ended % change (calculated)",
   "source": "FRED / US BLS",
   "url": "https://fred.stlouisfed.org/series/CPIAUCNS",
   "stale": true
  },
  "inflation.world": {
   "value": 0.05,
   "as_at": "2026-01-31",
   "freq": "annual",
   "ago": {
    "value": 0.2254,
    "date": "2025-01-31"
   },
   "low": {
    "value": 0.05,
    "date": "2021-01-31"
   },
   "high": {
    "value": 6.5679,
    "date": "2004-01-31"
   },
   "pct": 5.4,
   "since": 1990,
   "n": 37,
   "recent": [
    [
     "2019-01-31",
     1.9688
    ],
    [
     "2020-01-31",
     0.6712
    ],
    [
     "2021-01-31",
     0.05
    ],
    [
     "2022-01-31",
     0.05
    ],
    [
     "2023-01-31",
     0.05
    ],
    [
     "2024-01-31",
     1.1125
    ],
    [
     "2025-01-31",
     0.2254
    ],
    [
     "2026-01-31",
     0.05
    ]
   ],
   "label": "World consumer prices, annual average % change (latest year is an IMF estimate)",
   "source": "IMF World Economic Outlook",
   "url": "https://www.imf.org/external/datamapper/PCPIPCH@WEO/WEOWORLD",
   "stale": true
  },
  "cash.au": {
   "value": 4.83,
   "as_at": "2026-11-30",
   "freq": "monthly",
   "ago": {
    "value": 3.6,
    "date": "2025-11-30"
   },
   "low": {
    "value": 0.1,
    "date": "2020-12-31"
   },
   "high": {
    "value": 14.0,
    "date": "1990-08-31"
   },
   "pct": 60.7,
   "since": 1990,
   "n": 436,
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
     3.83
    ],
    [
     "2026-03-31",
     3.96
    ],
    [
     "2026-04-30",
     4.1
    ],
    [
     "2026-05-31",
     4.31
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
     4.36
    ],
    [
     "2026-10-31",
     4.6
    ],
    [
     "2026-11-30",
     4.83
    ]
   ],
   "label": "RBA cash rate target",
   "source": "RBA Table F1",
   "url": "https://www.rba.gov.au/statistics/cash-rate/"
  },
  "cash.us": {
   "value": 4.1836,
   "as_at": "2026-11-30",
   "freq": "monthly",
   "ago": {
    "value": 2.8108,
    "date": "2025-11-30"
   },
   "low": {
    "value": 1.95,
    "date": "2016-10-31"
   },
   "high": {
    "value": 6.0803,
    "date": "1993-04-30"
   },
   "pct": 66.3,
   "since": 1990,
   "n": 443,
   "recent": [
    [
     "2025-11-30",
     2.8108
    ],
    [
     "2025-12-31",
     3.1928
    ],
    [
     "2026-01-31",
     3.3859
    ],
    [
     "2026-02-28",
     3.2199
    ],
    [
     "2026-03-31",
     3.5629
    ],
    [
     "2026-04-30",
     3.535
    ],
    [
     "2026-05-31",
     3.8164
    ],
    [
     "2026-06-30",
     4.0449
    ],
    [
     "2026-07-31",
     4.3715
    ],
    [
     "2026-08-31",
     4.0328
    ],
    [
     "2026-09-30",
     4.0493
    ],
    [
     "2026-10-31",
     3.8393
    ],
    [
     "2026-11-30",
     4.1836
    ]
   ],
   "label": "Federal funds effective rate (monthly average)",
   "source": "FRED / Federal Reserve",
   "url": "https://fred.stlouisfed.org/series/FEDFUNDS",
   "stale": true
  },
  "cash.world": {
   "value": 3.9386,
   "as_at": "2026-11-30",
   "freq": "monthly",
   "ago": {
    "value": 5.06,
    "date": "2025-11-30"
   },
   "low": {
    "value": 2.641,
    "date": "2020-01-31"
   },
   "high": {
    "value": 5.9965,
    "date": "2024-11-30"
   },
   "pct": 49.4,
   "since": 2000,
   "n": 323,
   "recent": [
    [
     "2025-11-30",
     5.06
    ],
    [
     "2025-12-31",
     5.2369
    ],
    [
     "2026-01-31",
     5.2783
    ],
    [
     "2026-02-28",
     5.2695
    ],
    [
     "2026-03-31",
     5.3867
    ],
    [
     "2026-04-30",
     5.2093
    ],
    [
     "2026-05-31",
     4.9317
    ],
    [
     "2026-06-30",
     4.4217
    ],
    [
     "2026-07-31",
     4.3247
    ],
    [
     "2026-08-31",
     4.4575
    ],
    [
     "2026-09-30",
     4.1776
    ],
    [
     "2026-10-31",
     3.9226
    ],
    [
     "2026-11-30",
     3.9386
    ]
   ],
   "label": "Average policy rate of five major central banks",
   "source": "FRED (Fed, ECB, BoE, BoJ, BoC)",
   "url": "https://fred.stlouisfed.org/",
   "stale": true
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
   "value": 5.0162,
   "as_at": "2026-10-31",
   "freq": "quarterly",
   "ago": {
    "value": 5.9936,
    "date": "2025-10-31"
   },
   "low": {
    "value": -0.1627,
    "date": "1995-01-31"
   },
   "high": {
    "value": 6.7258,
    "date": "2023-01-31"
   },
   "pct": 84.1,
   "since": 1990,
   "n": 148,
   "recent": [
    [
     "2025-10-31",
     5.9936
    ],
    [
     "2026-01-31",
     5.9179
    ],
    [
     "2026-04-30",
     5.3455
    ],
    [
     "2026-07-31",
     4.8924
    ],
    [
     "2026-10-31",
     5.0162
    ]
   ],
   "label": "Real GDP, year-ended % change (calculated)",
   "source": "FRED / US BEA",
   "url": "https://fred.stlouisfed.org/series/GDPC1",
   "stale": true
  },
  "gdp.world": {
   "value": 3.4081,
   "as_at": "2026-01-31",
   "freq": "annual",
   "ago": {
    "value": 3.6738,
    "date": "2025-01-31"
   },
   "low": {
    "value": 2.4378,
    "date": "1990-01-31"
   },
   "high": {
    "value": 8.149,
    "date": "2003-01-31"
   },
   "pct": 25.7,
   "since": 1990,
   "n": 37,
   "recent": [
    [
     "2019-01-31",
     4.3977
    ],
    [
     "2020-01-31",
     2.949
    ],
    [
     "2021-01-31",
     3.2827
    ],
    [
     "2022-01-31",
     2.7021
    ],
    [
     "2023-01-31",
     2.7095
    ],
    [
     "2024-01-31",
     3.7964
    ],
    [
     "2025-01-31",
     3.6738
    ],
    [
     "2026-01-31",
     3.4081
    ]
   ],
   "label": "World real GDP growth (latest year is an IMF estimate)",
   "source": "IMF World Economic Outlook",
   "url": "https://www.imf.org/external/datamapper/NGDP_RPCH@WEO/WEOWORLD",
   "stale": true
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
   "value": 6.0377,
   "as_at": "2026-11-30",
   "freq": "monthly",
   "ago": {
    "value": 6.7228,
    "date": "2025-11-30"
   },
   "low": {
    "value": 4.4197,
    "date": "1999-10-31"
   },
   "high": {
    "value": 8.0655,
    "date": "1995-06-30"
   },
   "pct": 58.8,
   "since": 1990,
   "n": 443,
   "recent": [
    [
     "2025-11-30",
     6.7228
    ],
    [
     "2025-12-31",
     6.5916
    ],
    [
     "2026-01-31",
     6.4165
    ],
    [
     "2026-02-28",
     6.2855
    ],
    [
     "2026-03-31",
     6.4711
    ],
    [
     "2026-04-30",
     6.44
    ],
    [
     "2026-05-31",
     6.0108
    ],
    [
     "2026-06-30",
     6.023
    ],
    [
     "2026-07-31",
     6.1264
    ],
    [
     "2026-08-31",
     5.4846
    ],
    [
     "2026-09-30",
     5.734
    ],
    [
     "2026-10-31",
     5.657
    ],
    [
     "2026-11-30",
     6.0377
    ]
   ],
   "label": "Unemployment rate, seasonally adjusted",
   "source": "FRED / US BLS",
   "url": "https://fred.stlouisfed.org/series/UNRATE",
   "stale": true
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
   "value": 9158.8,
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
   "pct": 99.6,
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
     9066.0996
    ],
    [
     "2026-12-04",
     9158.8
    ]
   ],
   "ret12": 5.1,
   "from_high": -0.43,
   "label": "S&P/ASX 200",
   "source": "Yahoo Finance (unofficial feed)",
   "url": "https://finance.yahoo.com/quote/%5EAXJO/"
  },
  "shares.us": {
   "value": 7405.98,
   "as_at": "2026-12-03",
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
   "pct": 98.5,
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
     7401.2598
    ],
    [
     "2026-12-03",
     7405.98
    ]
   ],
   "ret12": 7.66,
   "from_high": -3.65,
   "label": "S&P 500",
   "source": "Yahoo Finance (unofficial feed)",
   "url": "https://finance.yahoo.com/quote/%5EGSPC/"
  },
  "shares.world": {
   "value": 153.35,
   "as_at": "2026-12-03",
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
   "pct": 97.1,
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
     153.1
    ],
    [
     "2026-12-03",
     153.35
    ]
   ],
   "ret12": 8.38,
   "from_high": -4.56,
   "label": "MSCI ACWI, tracked by the iShares ACWI ETF (USD, from 2008)",
   "source": "Yahoo Finance (unofficial feed)",
   "url": "https://finance.yahoo.com/quote/ACWI/"
  }
 }
};
