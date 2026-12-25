# Predictive Analytics Using Historical Data

## Project Overview

Predictive Analytics Using Historical Data is a Data Analytics and Machine Learning project developed as part of the Data Analytics Internship at Thiranex EduTech LLP.

This project focuses on analyzing historical revenue data and developing predictive models to forecast future business performance. It combines statistical time-series forecasting and machine learning regression techniques to identify trends, seasonal patterns, and potential revenue growth opportunities.

The project demonstrates an end-to-end predictive analytics workflow, from data preprocessing and feature engineering to model evaluation, forecasting, and business interpretation.

## Project Objectives

- Analyze historical revenue and sales trends.
- Identify seasonal patterns in business performance.
- Clean and preprocess historical data.
- Develop and compare predictive forecasting models.
- Evaluate model performance using statistical metrics.
- Generate future revenue forecasts.
- Support data-driven business planning.

## Tools & Technologies

| Technology | Purpose |
|---|---|
| Python | Predictive analytics and automation |
| Pandas | Data manipulation and preprocessing |
| NumPy | Numerical computations |
| Scikit-learn | Machine learning and model evaluation |
| Statsmodels | Statistical time-series forecasting |
| Matplotlib | Data visualization |
| SARIMA | Seasonal time-series forecasting |
| Random Forest | Machine learning regression |
| GitHub | Project documentation and version control |

## Project Methodology

### 1. Historical Data Analysis

Analyzed historical monthly revenue data to understand long-term growth patterns, seasonal variations, and changes in business performance.

### 2. Data Cleaning and Preprocessing

Prepared the historical dataset for predictive modeling by handling data-quality issues and organizing observations into a chronological time series.

### 3. Feature Engineering

Generated relevant time-based and historical revenue features to improve the machine learning model's ability to identify meaningful patterns.

### 4. Predictive Model Development

Implemented two different forecasting approaches:

**SARIMA — Seasonal Autoregressive Integrated Moving Average**

A statistical forecasting model designed to capture historical trends and recurring seasonal patterns in time-series data.

**Random Forest Regression**

An ensemble machine learning algorithm used to predict revenue based on engineered historical and time-related features.

### 5. Model Evaluation

Compared forecasting models using performance evaluation metrics to understand prediction accuracy and generalization.

Evaluation metrics include:

- Mean Absolute Error (MAE)
- Root Mean Squared Error (RMSE)
- Mean Absolute Percentage Error (MAPE)
- R-squared (R²)

### 6. Revenue Forecasting

Generated future revenue predictions and visualized forecasting results to demonstrate potential business performance trends.

## Key Features

- End-to-end predictive analytics pipeline.
- Historical revenue analysis.
- Time-series data preprocessing.
- Feature engineering.
- SARIMA forecasting implementation.
- Random Forest regression implementation.
- Comparative model evaluation.
- Historical and predicted revenue visualization.
- Exportable forecasting results.
- Reproducible Python implementation.

## Business Applications

Predictive analytics can support organizations in several areas:

- Revenue forecasting and financial planning.
- Inventory and resource optimization.
- Sales strategy development.
- Seasonal demand analysis.
- Budget allocation.
- Business growth planning.
- Data-driven risk assessment.

## Project Structure

| File | Description |
|---|---|
| `run.py` | Predictive analytics implementation |
| `requirements.txt` | Required Python dependencies |
| `demo_history.csv` | Synthetic historical revenue dataset |
| `clean_history.csv` | Preprocessed historical data |
| `holdout.csv` | Model evaluation predictions |
| `metrics.csv` | Forecasting model performance metrics |
| `forecast.csv` | Future revenue predictions |
| `forecast.png` | Revenue forecasting visualization |
| `RESULTS.md` | Detailed experimental results |

## Installation & Execution

Install the required Python dependencies:

```bash
pip install -r requirements.txt
```

Execute the predictive analytics pipeline:

```bash
python run.py
```

The pipeline generates preprocessed data, model evaluation results, revenue forecasts, and analytical visualizations.

## Dataset & Model Validation

The project uses a synthetic historical revenue dataset designed to demonstrate predictive analytics techniques in a realistic business scenario.

Both forecasting approaches were successfully executed, and their generated outputs are included in this repository.

Detailed model performance and forecasting results are available in `RESULTS.md` and `metrics.csv`.

The forecasts demonstrate the methodology and should not be interpreted as actual financial projections for a real organization.

## Learning Outcomes

Through this project, I gained practical exposure to:

- Historical data analysis.
- Time-series forecasting.
- Statistical modeling.
- Machine learning regression.
- Data preprocessing and feature engineering.
- SARIMA model implementation.
- Random Forest regression.
- Predictive model evaluation.
- Revenue forecasting and visualization.
- Business intelligence and analytical decision-making.

## Conclusion

The Predictive Analytics Using Historical Data project demonstrates how statistical modeling and machine learning techniques can transform historical information into forward-looking business insights.

By combining data preprocessing, feature engineering, predictive modeling, and performance evaluation, this project establishes a practical foundation for revenue forecasting and data-driven business planning.

---

**Developed by:** Boddapati Venkata Sumanth

**Internship:** Data Analytics — Thiranex EduTech LLP

**Domain:** Data Analytics, Machine Learning & Predictive Analytics

**Models:** SARIMA & Random Forest Regression
