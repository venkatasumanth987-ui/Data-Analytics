# ANALYTIX | Data Analytics Portfolio

ANALYTIX brings together four projects from my data analytics internship at Thiranex EduTech LLP. Explore sales trends, compare customer groups, test revenue forecasts and review data quality in one dashboard.

[![Live Demo](https://img.shields.io/badge/Live_Demo-26354F?style=for-the-badge&logo=vercel&logoColor=white)](https://analytix-gules.vercel.app/)
[![Source Code](https://img.shields.io/badge/Source_Code-57418B?style=for-the-badge&logo=github&logoColor=white)](./ANALYTIX/)
[![Projects](https://img.shields.io/badge/Projects-1565A7?style=for-the-badge&logo=python&logoColor=white)](#analytics-projects)
[![Getting Started](https://img.shields.io/badge/Getting_Started-CC0000?style=for-the-badge&logo=readthedocs&logoColor=white)](#getting-started)

---

[![ANALYTIX overview with sales totals, monthly revenue and product mix](https://github.com/user-attachments/assets/cb6eca7d-8ee7-433d-91a8-d1861262f0b4)](https://analytix-gules.vercel.app/#/overview)

## What you can explore

Start with the [overview](https://analytix-gules.vercel.app/#/overview) for a summary, then open the [Data Explorer](https://analytix-gules.vercel.app/#/explorer) to inspect the records behind each report.

- **Interactive reports:** Revenue trends, regional performance, customer segments, forecast comparisons and quality audits.
- **Data Explorer:** Search, sort, inspect and export records across 15 tables.
- **Repository Library:** Browse the 31 files from the original analytics projects, download available datasets and preview charts and documentation.
- **Cross-device experience:** Responsive layouts for desktop and mobile, collapsible navigation and configurable display preferences.

### Explore the reports

| [Sales analysis](https://analytix-gules.vercel.app/#/sales) | [Customer segmentation](https://analytix-gules.vercel.app/#/customers) | [Revenue forecasting](https://analytix-gules.vercel.app/#/forecasting) | [Data quality](https://analytix-gules.vercel.app/#/quality) |
| :--- | :--- | :--- | :--- |
| $174,720.08 revenue | 360 customer records | 48 months of history | 542 raw records |
| 420 transactions | 2 customer clusters | 6-month holdout | 520 cleaned records |

These figures come from the bundled project snapshot, not a live production database. The workbook and Python demonstration datasets are separate sources.

## Analytics projects

| Project | Objective | Methods and tools | Explore |
| --- | --- | --- | --- |
| **Sales & Revenue Analysis** | Understand revenue trends, regional contribution and product performance | Power BI, Excel, KPI analysis | [Project folder](./Sales%20%26%20Revenue%20Analysis%20Dashboard/) · [Power BI](./Sales%20%26%20Revenue%20Analysis%20Dashboard/Original_Sales.pbix) · [Excel](./Sales%20%26%20Revenue%20Analysis%20Dashboard/Sales_Dashboard.xlsx) |
| **Customer Segmentation** | Identify groups with similar purchasing behaviour | Python, K-Means clustering, feature analysis | [Project folder](./Customer%20Segmentation%20Project/) · [Results](./Customer%20Segmentation%20Project/RESULTS.md) · [Power BI](./Customer%20Segmentation%20Project/Original_Customer.pbix) |
| **Predictive Analytics** | Compare models for forecasting future revenue | SARIMA, Random Forest, time-series evaluation | [Project folder](./Predictive%20Analytics%20Using%20Historical%20Data/) · [Metrics](./Predictive%20Analytics%20Using%20Historical%20Data/metrics.csv) · [Forecast](./Predictive%20Analytics%20Using%20Historical%20Data/forecast.csv) |
| **Data Cleaning & Reporting Automation** | Improve data quality and identify records requiring review | Pandas, validation, deduplication, reporting | [Project folder](./Data%20Cleaning%20%26%20Reporting%20Automation/) · [Audit](./Data%20Cleaning%20%26%20Reporting%20Automation/audit.csv) · [Results](./Data%20Cleaning%20%26%20Reporting%20Automation/RESULTS.md) |

## Analytics workflow

```mermaid
flowchart LR
    A[Sales workbook] --> B[Revenue trends]
    C[Synthetic datasets] --> D[Cleaning and quality audit]
    C --> E[Customer segments]
    C --> F[Forecast comparison]
    B --> G[ANALYTIX dashboard]
    D --> G
    E --> G
    F --> G
```

## Results from the Python demos

These scripts use **synthetic data**. The figures below describe the demonstration runs and should be interpreted separately from the original Power BI reports.

### Revenue forecasting

SARIMA had a mean absolute error of **747.59** on the six-month holdout, compared with **2,217.50** for Random Forest. The January–June 2025 forecast is a historical exercise.

[![Forecast report comparing SARIMA and Random Forest on synthetic revenue](https://github.com/user-attachments/assets/3afde0cd-d635-47e5-8ff3-6d4affc51d82)](https://analytix-gules.vercel.app/#/forecasting)

[View the original forecast chart](./Predictive%20Analytics%20Using%20Historical%20Data/forecast.png)

### Customer segmentation

Of the two to six clusters tested, **two clusters** had the highest silhouette score (0.515). The [segment summary](./Customer%20Segmentation%20Project/segment_summary.csv) compares their purchasing patterns.

The dashboard groups 360 profiles into 240 occasional and 120 high-value customers. Select either group to compare spending and purchase frequency.

[![Spending by income and a breakdown of the two customer groups](https://github.com/user-attachments/assets/5f5e5d59-c8c1-450a-8772-dc235b03ac77)](https://analytix-gules.vercel.app/#/customers)

[View the original segment chart](./Customer%20Segmentation%20Project/segments.png)

### Data quality

Removing **22 duplicate rows** left 520 of 542 records. The pipeline flagged 25 negative amounts for review and kept them in the output.

[View the data quality audit chart](./Data%20Cleaning%20%26%20Reporting%20Automation/quality.png)

## Technology stack

| Area | Technologies |
| --- | --- |
| Data analysis and preparation | Python, Pandas, NumPy, Microsoft Excel |
| Machine learning and forecasting | Scikit-learn, K-Means, Random Forest, Statsmodels, SARIMA |
| Visualisation and business intelligence | Power BI, Matplotlib |
| Web application | React, TypeScript, Vite, CSS, Lucide icons |
| Source control | Git and GitHub |

## Repository structure

```text
Data-Analytics/
├── ANALYTIX/
│   ├── src/                 # Dashboard UI, charts, data, and assets
│   ├── scripts/             # Data import and portable build helpers
│   ├── tests/               # Analytics consistency tests
│   ├── package.json         # Frontend dependencies and commands
│   └── README.md            # Dashboard setup and documentation
├── Sales & Revenue Analysis Dashboard/
├── Customer Segmentation Project/
├── Predictive Analytics Using Historical Data/
├── Data Cleaning & Reporting Automation/
└── README.md
```

## Getting started

### 1. Run ANALYTIX locally

Install Node.js 22 or newer, then clone the repository:

```bash
git clone https://github.com/venkatasumanth987-ui/Data-Analytics.git
cd Data-Analytics/ANALYTIX
npm ci
npm run dev
```

Open the local URL shown in the terminal. The application uses bundled data and does not require an API key or backend server.

To verify calculations and create a production build:

```bash
npm test
npm run build
npm run preview
```

### 2. Run a Python analytics demo

Open a terminal in any of the three Python project folders. Use a virtual environment and run the commands in a working copy, since the scripts regenerate output files.

```bash
python -m pip install -r requirements.txt
python run.py
```

Compare the generated CSV files and chart with the folder's `RESULTS.md`.

### 3. Open original reporting files

Download the Excel workbook or PBIX report from the appropriate project folder and open it using Microsoft Excel or Power BI Desktop. The original Power BI reports are linked from ANALYTIX, not rendered inside the web dashboard.

## Data and reproducibility

The web application uses a saved repository snapshot with 15 browsable tables, including 11 CSV datasets, three Excel sheets and model-selection scores. It supports offline analysis of that snapshot; changes to the source repository are not automatically synced. Each project's README and results document explain the original workflow and limitations.

---

**Built as a practical data analytics and business intelligence portfolio.**
