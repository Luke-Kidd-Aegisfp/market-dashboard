window.MARKET_DATA = {
 "generated_at": "2026-12-04T03:49:23+00:00",
 "sample": true,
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
   "value": 3.2126,
   "as_at": "2026-10-31",
   "freq": "quarterly",
   "ago": {
    "value": 3.4989,
    "date": "2025-10-31"
   },
   "low": {
    "value": 1.4376,
    "date": "2001-04-30"
   },
   "high": {
    "value": 5.6695,
    "date": "2021-04-30"
   },
   "pct": 30.7,
   "since": 1990,
   "n": 148,
   "recent": [
    [
     "2025-10-31",
     3.4989
    ],
    [
     "2026-01-31",
     2.8272
    ],
    [
     "2026-04-30",
     2.6236
    ],
    [
     "2026-07-31",
     2.922
    ],
    [
     "2026-10-31",
     3.2126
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
   "url": "https://fred.stlouisfed.org/series/CPIAUCNS"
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
   "url": "https://www.imf.org/external/datamapper/PCPIPCH@WEO/WEOWORLD"
  },
  "cash.au": {
   "value": 4.4235,
   "as_at": "2026-11-30",
   "freq": "monthly",
   "ago": {
    "value": 3.98,
    "date": "2025-11-30"
   },
   "low": {
    "value": 2.3283,
    "date": "1999-09-30"
   },
   "high": {
    "value": 6.3097,
    "date": "2016-12-31"
   },
   "pct": 70.8,
   "since": 1990,
   "n": 443,
   "recent": [
    [
     "2025-11-30",
     3.98
    ],
    [
     "2025-12-31",
     3.6267
    ],
    [
     "2026-01-31",
     3.8694
    ],
    [
     "2026-02-28",
     3.53
    ],
    [
     "2026-03-31",
     4.1937
    ],
    [
     "2026-04-30",
     4.2342
    ],
    [
     "2026-05-31",
     4.1787
    ],
    [
     "2026-06-30",
     4.375
    ],
    [
     "2026-07-31",
     4.3462
    ],
    [
     "2026-08-31",
     4.3447
    ],
    [
     "2026-09-30",
     4.218
    ],
    [
     "2026-10-31",
     4.2857
    ],
    [
     "2026-11-30",
     4.4235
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
   "url": "https://fred.stlouisfed.org/series/FEDFUNDS"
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
   "url": "https://fred.stlouisfed.org/"
  },
  "gdp.au": {
   "value": 1.0094,
   "as_at": "2026-10-31",
   "freq": "quarterly",
   "ago": {
    "value": 0.4396,
    "date": "2025-10-31"
   },
   "low": {
    "value": -2.4806,
    "date": "2023-07-31"
   },
   "high": {
    "value": 5.7729,
    "date": "2006-04-30"
   },
   "pct": 27.4,
   "since": 1990,
   "n": 148,
   "recent": [
    [
     "2025-10-31",
     0.4396
    ],
    [
     "2026-01-31",
     1.4741
    ],
    [
     "2026-04-30",
     1.0448
    ],
    [
     "2026-07-31",
     0.9319
    ],
    [
     "2026-10-31",
     1.0094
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
   "url": "https://fred.stlouisfed.org/series/GDPC1"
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
   "url": "https://www.imf.org/external/datamapper/NGDP_RPCH@WEO/WEOWORLD"
  },
  "unemployment.au": {
   "value": 5.5994,
   "as_at": "2026-11-30",
   "freq": "monthly",
   "ago": {
    "value": 5.3184,
    "date": "2025-11-30"
   },
   "low": {
    "value": 3.8978,
    "date": "1999-10-31"
   },
   "high": {
    "value": 8.038,
    "date": "2017-08-31"
   },
   "pct": 45.7,
   "since": 1990,
   "n": 443,
   "recent": [
    [
     "2025-11-30",
     5.3184
    ],
    [
     "2025-12-31",
     5.1573
    ],
    [
     "2026-01-31",
     5.2234
    ],
    [
     "2026-02-28",
     5.7476
    ],
    [
     "2026-03-31",
     5.4185
    ],
    [
     "2026-04-30",
     5.3973
    ],
    [
     "2026-05-31",
     5.2963
    ],
    [
     "2026-06-30",
     5.4217
    ],
    [
     "2026-07-31",
     5.5331
    ],
    [
     "2026-08-31",
     5.4983
    ],
    [
     "2026-09-30",
     5.9681
    ],
    [
     "2026-10-31",
     5.5791
    ],
    [
     "2026-11-30",
     5.5994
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
   "url": "https://fred.stlouisfed.org/series/UNRATE"
  },
  "unemployment.world": {
   "value": 3.3462,
   "as_at": "2026-01-31",
   "freq": "annual",
   "ago": {
    "value": 3.8923,
    "date": "2025-01-31"
   },
   "low": {
    "value": 3.0053,
    "date": "2000-01-31"
   },
   "high": {
    "value": 9.3609,
    "date": "2009-01-31"
   },
   "pct": 6.8,
   "since": 1990,
   "n": 37,
   "recent": [
    [
     "2019-01-31",
     5.113
    ],
    [
     "2020-01-31",
     4.7057
    ],
    [
     "2021-01-31",
     3.5596
    ],
    [
     "2022-01-31",
     3.0577
    ],
    [
     "2023-01-31",
     3.4311
    ],
    [
     "2024-01-31",
     3.676
    ],
    [
     "2025-01-31",
     3.8923
    ],
    [
     "2026-01-31",
     3.3462
    ]
   ],
   "label": "World unemployment rate (ILO modelled estimate)",
   "source": "World Bank",
   "url": "https://data.worldbank.org/indicator/SL.UEM.TOTL.ZS?locations=1W"
  },
  "shares.au": {
   "value": 4540.5033,
   "as_at": "2026-11-30",
   "freq": "daily",
   "ago": {
    "value": 4959.0385,
    "date": "2025-11-30"
   },
   "low": {
    "value": 698.7333,
    "date": "1991-04-30"
   },
   "high": {
    "value": 6069.9449,
    "date": "2025-01-31"
   },
   "pct": 79.1,
   "since": 1990,
   "n": 443,
   "recent": [
    [
     "2025-11-30",
     4959.0385
    ],
    [
     "2025-12-31",
     5220.8773
    ],
    [
     "2026-01-31",
     4907.148
    ],
    [
     "2026-02-28",
     4917.2832
    ],
    [
     "2026-03-31",
     4902.8763
    ],
    [
     "2026-04-30",
     4475.2649
    ],
    [
     "2026-05-31",
     4597.7044
    ],
    [
     "2026-06-30",
     4375.6272
    ],
    [
     "2026-07-31",
     4597.9254
    ],
    [
     "2026-08-31",
     4465.1847
    ],
    [
     "2026-09-30",
     4317.5469
    ],
    [
     "2026-10-31",
     4424.9395
    ],
    [
     "2026-11-30",
     4540.5033
    ]
   ],
   "ret12": -8.44,
   "from_high": -25.2,
   "label": "S&P/ASX 200",
   "source": "Yahoo Finance (unofficial feed)",
   "url": "https://finance.yahoo.com/quote/%5EAXJO/"
  },
  "shares.us": {
   "value": 6100.7523,
   "as_at": "2026-11-30",
   "freq": "daily",
   "ago": {
    "value": 6196.4626,
    "date": "2025-11-30"
   },
   "low": {
    "value": 1002.9408,
    "date": "1990-01-31"
   },
   "high": {
    "value": 7243.2743,
    "date": "2024-06-30"
   },
   "pct": 92.2,
   "since": 1990,
   "n": 443,
   "recent": [
    [
     "2025-11-30",
     6196.4626
    ],
    [
     "2025-12-31",
     6249.6474
    ],
    [
     "2026-01-31",
     6557.4015
    ],
    [
     "2026-02-28",
     6856.9719
    ],
    [
     "2026-03-31",
     6481.9697
    ],
    [
     "2026-04-30",
     6424.542
    ],
    [
     "2026-05-31",
     6358.4346
    ],
    [
     "2026-06-30",
     6333.6154
    ],
    [
     "2026-07-31",
     6278.4208
    ],
    [
     "2026-08-31",
     6272.4063
    ],
    [
     "2026-09-30",
     6170.2546
    ],
    [
     "2026-10-31",
     6001.0941
    ],
    [
     "2026-11-30",
     6100.7523
    ]
   ],
   "ret12": -1.54,
   "from_high": -15.77,
   "label": "S&P 500",
   "source": "Yahoo Finance (unofficial feed)",
   "url": "https://finance.yahoo.com/quote/%5EGSPC/"
  },
  "shares.world": {
   "value": 15999.2692,
   "as_at": "2026-11-30",
   "freq": "daily",
   "ago": {
    "value": 13772.9846,
    "date": "2025-11-30"
   },
   "low": {
    "value": 1014.6816,
    "date": "1990-02-28"
   },
   "high": {
    "value": 15999.2692,
    "date": "2026-11-30"
   },
   "pct": 99.9,
   "since": 1990,
   "n": 443,
   "recent": [
    [
     "2025-11-30",
     13772.9846
    ],
    [
     "2025-12-31",
     12843.4062
    ],
    [
     "2026-01-31",
     12692.5263
    ],
    [
     "2026-02-28",
     13018.9229
    ],
    [
     "2026-03-31",
     12703.0074
    ],
    [
     "2026-04-30",
     12477.5784
    ],
    [
     "2026-05-31",
     13182.1816
    ],
    [
     "2026-06-30",
     13856.2618
    ],
    [
     "2026-07-31",
     14213.0204
    ],
    [
     "2026-08-31",
     14567.6154
    ],
    [
     "2026-09-30",
     15508.4164
    ],
    [
     "2026-10-31",
     15590.1865
    ],
    [
     "2026-11-30",
     15999.2692
    ]
   ],
   "ret12": 16.16,
   "from_high": 0.0,
   "label": "MSCI ACWI, tracked by the iShares ACWI ETF (USD, from 2008)",
   "source": "Yahoo Finance (unofficial feed)",
   "url": "https://finance.yahoo.com/quote/ACWI/"
  }
 }
};
