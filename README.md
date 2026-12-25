# Data Analytics Portfolio

Four projects from my data analytics internship at Thiranex EduTech LLP explore sales performance, customer behavior, data quality and revenue forecasting. Open the Power BI and Excel files to explore the dashboards, or start with the Python charts and results below.

## ANALYTIX — Interactive web dashboard

[Open the live dashboard](https://analytix-dashboard.b-venkata-su-8076.chatgpt.site/) · [Website source code and setup instructions](./ANALYTIX/)

Run locally with Node.js 22: `cd ANALYTIX`, `npm ci`, then `npm run dev`.

## Explore the projects

| Business question | Method | Files |
| --- | --- | --- |
| [How do sales and revenue change over time?](./Sales%20%26%20Revenue%20Analysis%20Dashboard/) | Interactive reporting in Power BI and Excel | [Power BI](./Sales%20%26%20Revenue%20Analysis%20Dashboard/Original_Sales.pbix) · [Excel](./Sales%20%26%20Revenue%20Analysis%20Dashboard/Sales_Dashboard.xlsx) |
| [Which customers behave alike?](./Customer%20Segmentation%20Project/) | Compare clusters using age, income, recency, frequency and monetary value | [Results](./Customer%20Segmentation%20Project/RESULTS.md) · [Power BI](./Customer%20Segmentation%20Project/Original_Customer.pbix) |
| [Which records need review?](./Data%20Cleaning%20%26%20Reporting%20Automation/) | Remove duplicates, handle missing values and flag unusual records | [Audit](./Data%20Cleaning%20%26%20Reporting%20Automation/audit.csv) · [Results](./Data%20Cleaning%20%26%20Reporting%20Automation/RESULTS.md) |
| [Which model forecasts revenue more accurately?](./Predictive%20Analytics%20Using%20Historical%20Data/) | Compare SARIMA and Random Forest on six held-out months | [Metrics](./Predictive%20Analytics%20Using%20Historical%20Data/metrics.csv) · [Forecast](./Predictive%20Analytics%20Using%20Historical%20Data/forecast.csv) |

## Results from the Python demos

These scripts use **synthetic data**. The figures below describe the demonstration runs and should be interpreted separately from the original Power BI reports.

### Revenue forecasting

SARIMA had a mean absolute error of **747.59** on the six-month holdout, compared with **2,217.50** for Random Forest. The January–June 2025 forecast is a historical exercise.

![Historical revenue and model forecasts](./Predictive%20Analytics%20Using%20Historical%20Data/forecast.png)

### Customer segmentation

Of the two to six clusters tested, **two clusters** had the highest silhouette score (0.515). The [segment summary](./Customer%20Segmentation%20Project/segment_summary.csv) compares their purchasing patterns.

![Customer segments on the demonstration dataset](./Customer%20Segmentation%20Project/segments.png)

### Data quality

Removing **22 duplicate rows** left 520 of 542 records. The pipeline flagged 25 negative amounts for review and kept them in the output.

![Data quality audit of the cleaning steps](./Data%20Cleaning%20%26%20Reporting%20Automation/quality.png)

## Run a demo

Download the repository and open a terminal in any of the three Python project folders. Use a virtual environment and run these commands in a working copy because the scripts regenerate output files.

```sh
python -m pip install -r requirements.txt
python run.py
```

Compare the generated CSV files and chart with the folder’s `RESULTS.md`. For the sales dashboard, download the workbook or report and open it in Excel or Power BI Desktop.
