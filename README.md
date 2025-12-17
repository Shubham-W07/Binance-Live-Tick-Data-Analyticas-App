A real-time quantitative trading dashboard that monitors market inefficiencies through statistical arbitrage. It pipes live Binance data into a local engine for high-speed spread and correlation analysis.

## Quick Start
1. **Install:** `pip install -r requirements.txt`
2. **Launch:** `python app.py`
3. **View:** `http://localhost:5000`

## Methodology
The system captures live ticks via WebSockets and stores them in SQLite (WAL Mode). It aligns disparate price feeds using resampling to perform OLS regression, calculating the hedge ratio and Z-Score to identify trade signals when the spread deviates from its mean.


## Core Features & APIs
* **Market Data:** `/api/market_price`, `/api/market_stats`
* **Quantitative:** `/api/statistical_spread`, `/api/correlation`
* **Risk/Alerts:** `/api/risk_alerts` (Threshold-based detection)
* **Time-Series:** `/api/market_timeseries` (1s, 1m, 5m resolutions)
* **Data Management:** CSV Export endpoints and `/api/admin/schedule_jobs`

## Architecture
* **Ingestion:** Multithreaded Binance WebSocket workers.
* **Storage:** SQLite with WAL for high-concurrency read/writes.
* **Logic:** Pandas and Statsmodels for OLS/ADF calculations.
* **UI:** React with Recharts for real-time visualization.

**AI Tool:** Gemini (Google) / ChatGPT (OpenAI)
**Usage:**
* Refactoring legacy folder structures into a modular service-oriented architecture.
* Optimizing Pandas resampling logic for 1m and 5m timeframes.
* Designing the Draw.io XML structure and RESTful API naming conventions.
* Debugging multithreaded SQLite concurrency issues (WAL mode implementation).