# ANALYTIX | Data Analytics Portfolio

ANALYTIX brings four projects from my Thiranex EduTech LLP internship into one dashboard. Explore sales, customer segments, revenue forecasts and data quality through the [report library](https://analytix-gules.vercel.app/#/repository).

[![Live Demo](https://img.shields.io/badge/Live_Demo-26354F?style=for-the-badge&logo=vercel&logoColor=white)](https://analytix-gules.vercel.app/)
[![Source Code](https://img.shields.io/badge/Source_Code-57418B?style=for-the-badge&logo=github&logoColor=white)](./ANALYTIX/)
[![Projects](https://img.shields.io/badge/Projects-1565A7?style=for-the-badge&logo=python&logoColor=white)](#how-it-works)
[![Getting Started](https://img.shields.io/badge/Getting_Started-CC0000?style=for-the-badge&logo=readthedocs&logoColor=white)](#run-locally)

[![ANALYTIX overview with sales totals, monthly revenue and product mix](https://github.com/user-attachments/assets/cb6eca7d-8ee7-433d-91a8-d1861262f0b4)](https://analytix-gules.vercel.app/#/overview)

## The problem

A monthly sales total tells only part of the story. To plan the next quarter, an analyst needs to understand which products drove revenue, how customers differ, whether the forecast holds up and which records need review.

## How it works

### 1. Measure sales and test a forecast

**[Sales and revenue](./Sales%20%26%20Revenue%20Analysis%20Dashboard/)** · Compare regions and product mix across 420 transactions totaling **$174,720.08**. Use the Excel workbook and Power BI report to inspect the original sales analysis.

**[Predictive analytics](./Predictive%20Analytics%20Using%20Historical%20Data/)** · Compare SARIMA with Random Forest on six months held out from a 48-month series. SARIMA had the lower mean absolute error, 747.59 versus 2,217.50. The January–June 2025 forecast is a historical exercise.

[![Forecast report comparing SARIMA and Random Forest on synthetic revenue](https://github.com/user-attachments/assets/3afde0cd-d635-47e5-8ff3-6d4affc51d82)](https://analytix-gules.vercel.app/#/forecasting)

### 2. Understand customers and audit records

**[Customer segmentation](./Customer%20Segmentation%20Project/)** · K-Means grouped 360 profiles into 240 occasional and 120 high-value customers. Compare purchase frequency and spending. Two clusters had the best silhouette score (0.515) among the two to six tested.

**[Data cleaning and reporting](./Data%20Cleaning%20%26%20Reporting%20Automation/)** · Removing 22 duplicates left 520 of 542 records. The pipeline kept 25 negative amounts and flagged them for review so an analyst can investigate possible refunds or errors.

[![Spending by income and a breakdown of the two customer groups](https://github.com/user-attachments/assets/5f5e5d59-c8c1-450a-8772-dc235b03ac77)](https://analytix-gules.vercel.app/#/customers)

## Languages and tools

| Tool | Role |
| --- | --- |
| Python, pandas and NumPy | Clean records and prepare features. |
| scikit-learn and statsmodels | Train clusters and compare forecasts. |
| Excel and Power BI | Present sales and customer reports. |
| TypeScript, React, CSS and Vite | Render the dashboard and searchable tables. |

## Project structure

```text
Data-Analytics/
├── ANALYTIX/                                 Dashboard, tests and data
├── Sales & Revenue Analysis Dashboard/        Excel and Power BI
├── Customer Segmentation Project/             Profiles and clusters
├── Predictive Analytics Using Historical Data/ Forecasts and metrics
└── Data Cleaning & Reporting Automation/      Cleaned data and audit
```

## Run locally

Use Node.js 22 and npm. Open the URL printed by Vite.

```bash
git clone https://github.com/venkatasumanth987-ui/Data-Analytics.git
cd Data-Analytics
cd ANALYTIX
npm ci
npm test
npm run dev
```

## Notes and resources

The [Data Explorer](https://analytix-gules.vercel.app/#/explorer) reads 15 tables from a saved snapshot. The Python demos use synthetic datasets separate from the original workbooks.

To reproduce a demo, open its folder in a Python virtual environment, run `python -m pip install -r requirements.txt` and then `python run.py`. This regenerates the output files.

## About the author

**[B Venkata Sumanth](https://github.com/venkatasumanth987-ui)**

I work on data analytics, machine learning and web applications. I enjoy turning a practical question into a project that others can run, explore and learn from.
