# Customer Segmentation Using Machine Learning

## Project Overview

The Customer Segmentation Project is a Data Analytics and Machine Learning initiative developed as part of the Data Analytics Internship at Thiranex EduTech LLP.

This project focuses on identifying meaningful customer groups based on demographic characteristics, purchasing behaviour, spending patterns, and customer engagement using unsupervised machine learning techniques.

The primary objective is to help businesses better understand their customers and develop targeted marketing strategies, personalized recommendations, and customer retention initiatives.

## Project Objectives

- Analyze customer demographics and purchasing behaviour.
- Identify meaningful customer segments using machine learning.
- Understand customer spending and engagement patterns.
- Evaluate clustering performance using silhouette scores.
- Visualize customer groups and their characteristics.
- Support customer-centric business decision-making.

## Tools & Technologies

| Technology | Purpose |
|---|---|
| Python | Data analysis and machine learning |
| Pandas | Data manipulation and preprocessing |
| NumPy | Numerical computations |
| Scikit-learn | K-Means clustering and model evaluation |
| Matplotlib | Data visualization |
| Microsoft Power BI | Business intelligence and reporting |
| GitHub | Project documentation and version control |

## Project Methodology

### 1. Data Understanding

Explored customer-related attributes to understand demographic characteristics, purchasing behaviour, spending patterns, and differences in customer engagement.

### 2. Data Preprocessing

Prepared the customer dataset for machine learning by organizing relevant features and applying feature scaling to ensure meaningful distance-based comparisons.

### 3. Customer Segmentation

Implemented the K-Means clustering algorithm to identify customer groups with similar characteristics without requiring predefined class labels.

### 4. Model Evaluation

Evaluated clustering configurations using silhouette scores to assess cluster cohesion and separation.

### 5. Segment Analysis

Generated customer segment summaries to understand the characteristics and behavioural differences between identified customer groups.

### 6. Data Visualization

Created visual representations of customer segments to communicate clustering results and support business interpretation.

The original Power BI dashboard is also included as a supplementary business intelligence resource.

## Key Features

- Automated customer segmentation pipeline.
- Unsupervised machine learning implementation.
- Feature preprocessing and standardization.
- K-Means clustering.
- Silhouette score evaluation.
- Customer segment profiling.
- Visual representation of customer groups.
- Exportable analytical results.
- Reproducible Python implementation.

## Business Applications

Customer segmentation can help organizations develop more effective business strategies, including:

- Personalized marketing campaigns.
- Customer retention and loyalty programs.
- Identification of high-value customers.
- Targeted promotional strategies.
- Customer engagement optimization.
- Improved marketing resource allocation.
- Data-driven customer relationship management.

## Project Structure

| File | Description |
|---|---|
| `run.py` | Customer segmentation implementation |
| `requirements.txt` | Required Python dependencies |
| `demo_customers.csv` | Synthetic customer dataset |
| `segmented_customers.csv` | Customer-level clustering results |
| `segment_summary.csv` | Customer segment characteristics |
| `segments.png` | Customer segmentation visualization |
| `Original_Customer.pbix` | Original Power BI dashboard |
| `RESULTS.md` | Model evaluation and analytical results |

## Installation & Execution

Install the required dependencies:

```bash
pip install -r requirements.txt
```

Execute the customer segmentation pipeline:

```bash
python run.py
```

The pipeline generates customer segmentation results, cluster summaries, evaluation metrics, and visualizations.

## Dataset & Validation

The machine learning implementation uses a synthetic customer dataset designed to demonstrate customer segmentation techniques in a realistic analytical scenario.

The Python pipeline was successfully executed, and the generated outputs are included in this repository. Detailed evaluation results are available in `RESULTS.md`.

The original Power BI dashboard is provided separately and has not undergone full interactive validation in Power BI Desktop.

## Learning Outcomes

Through this project, I gained practical exposure to:

- Exploratory data analysis.
- Customer behaviour analysis.
- Data preprocessing and feature scaling.
- Unsupervised machine learning.
- K-Means clustering.
- Clustering model evaluation.
- Customer profiling and segmentation.
- Business intelligence and data visualization.
- Translating analytical results into business strategies.

## Conclusion

The Customer Segmentation Project demonstrates how machine learning and data analytics can be applied to understand customer behaviour and identify meaningful customer groups.

By combining data preprocessing, unsupervised learning, model evaluation, and visualization, this project provides a practical foundation for customer-centric business intelligence and targeted marketing strategies.

---

**Developed by:** Boddapati Venkata Sumanth

**Internship:** Data Analytics — Thiranex EduTech LLP

**Domain:** Data Analytics, Machine Learning & Business Intelligence

**Algorithm:** K-Means Clustering
