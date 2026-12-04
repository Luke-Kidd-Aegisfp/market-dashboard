# Economic and market dashboard

A hosted dashboard covering inflation, cash rate, GDP growth, unemployment and the share market for Australia, the US and the world. Each reading shows the latest value, the change over 12 months, where it sits between its historic low and high, and a 12-month trend line.

A scheduled job refreshes the data every morning (6:00 am Brisbane). You don't need to do anything once it's set up.

## One-time setup (about 15 minutes)

1. Create a free account at github.com, then create a new repository (for example `market-dashboard`). Leave it empty.
2. Upload everything in this folder to the repository, keeping the folder structure (`docs/`, `.github/workflows/`, `fetch_data.py`). Dragging the unzipped folder onto the repository page works.
3. Go to Settings > Actions > General > Workflow permissions and choose "Read and write permissions".
4. Go to the Actions tab, pick "Update market data" and press "Run workflow". It takes about a minute. A green tick means real data has loaded.
5. Go to Settings > Pages. Under "Build and deployment" choose "Deploy from a branch", branch `main`, folder `/docs`. After a minute your dashboard is live at the address shown on that page. Bookmark it.

## If something goes wrong

- A red cross on the Actions run means at least one source didn't load. Open the run and read the "Fetch data" step, which names the failing series. The dashboard keeps showing the last good reading for that series and flags it.
- You will get an email from GitHub when a run fails.
- The series IDs for the RBA, FRED, IMF and World Bank sources are listed in `fetch_data.py` under `sources()`. If a source renames something, that is the only place to change.
- Share prices come from Yahoo Finance's unofficial feed. It is the most likely thing to break.

## Notes

- GitHub Pages sites are public to anyone with the link. The data shown is public market data, but don't add client information to this repository.
- To test on your own machine: `python fetch_data.py --check` prints results without writing files. `python fetch_data.py --sample` writes synthetic data to preview the layout.
- Requires Python 3.9 or later and nothing else.
