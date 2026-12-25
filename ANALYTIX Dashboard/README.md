# 📊 ANALYTIX — Business Intelligence Dashboard

**Transforming Data into Actionable Business Insights**

A full-stack, interactive Business Intelligence and Data Analytics platform developed by **Boddapati Venkata Sumanth**.

ANALYTIX combines business analytics, customer intelligence, predictive forecasting, and data quality monitoring into a unified, modern dashboard experience. Built with a premium dark-mode interface, it integrates interactive visualizations, smooth animations, and a lightweight API architecture.

## ✨ Key Features

- **Sales Analytics** — Revenue insights, regional performance, and business KPI monitoring.
- **Customer Segmentation** — Customer behavior analysis and segmentation insights.
- **Predictive Forecasting** — Historical trends and precomputed forecasting results.
- **Data Quality Monitoring** — Data validation and quality assessment.
- **Data Explorer** — Explore underlying datasets through a dedicated interface.
- **Documentation** — Integrated project and analytical documentation.
- **Interactive UI/UX** — Dark-mode design, custom animations, SVG charts, and interactive dashboard components.

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript |
| Backend | Python, FastAPI |
| Styling | Custom CSS, Dark Mode, Animations |
| Visualization | Interactive SVG Charts |
| Data Exchange | REST API, JSON |
| Deployment | Docker, Render, Vercel |
| Version Control | Git, GitHub |

## 🏗️ System Architecture

```text
React + TypeScript Frontend
            ↕
       REST API / JSON
            ↕
       FastAPI Backend
            ↕
  Datasets & Analytical Outputs
```

The frontend retains the original dashboard styling, visualizations, animations, and interactions within a modern React and TypeScript architecture. FastAPI provides structured access to the underlying datasets and analytical outputs through REST API endpoints.

## 🚀 Getting Started

### 1. Start the Backend

Open a terminal and execute:

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python -m uvicorn main:app --reload
```

### 2. Start the Frontend

Open a separate terminal:

```powershell
cd frontend
npm install
npm run dev
```

### 3. Access the Application

| Service | URL |
|---|---|
| Frontend Dashboard | http://localhost:5173 |
| Backend API | http://localhost:8000 |
| Interactive API Documentation | http://localhost:8000/docs |

## 🌐 Deployment

### Option 1 — Unified Deployment with Render (Recommended)

Deploy the complete full-stack application as a single Docker-based web service.

1. Push the complete project folder to GitHub.
2. Create a new Web Service on Render.
3. Connect your GitHub repository.
4. Select Docker as the runtime.
5. Set the Root Directory to `ANALYTIX Dashboard` or the actual project folder name.
6. Deploy the application.
7. Add the generated public URL to your GitHub README.

The Dockerfile builds the React frontend and serves it through FastAPI on the same origin.

**No external database or API keys are required.**

### Option 2 — Independent Frontend and Backend Deployment

**Backend — Render**

Build command:

```bash
pip install -r requirements.txt
```

Start command:

```bash
uvicorn main:app --host 0.0.0.0 --port $PORT
```

Environment variable:

```env
CORS_ORIGINS=<frontend-url>
```

**Frontend — Vercel**

| Configuration | Value |
|---|---|
| Root Directory | `frontend` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Environment Variable | `VITE_API_URL=<backend-url>` |

## 🔌 REST API Reference

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | API health status |
| GET | `/api/workspace` | Dashboard workspace data |
| GET | `/api/datasets/{name}` | Retrieve a specific dataset |
| GET | `/api/sales/summary?region=All` | Retrieve regional sales insights |

Interactive API documentation is available through FastAPI Swagger UI at `/docs`.

## 📈 Data & Analytical Methodology

- **Sales Analytics:** Based on the original assignment dataset.
- **Customer Segmentation:** Uses synthetic customer data and saved analytical results.
- **Forecasting:** Presents precomputed forecasting outputs.
- **Data Quality:** Uses synthetic datasets and saved analytical outputs.

The application focuses on analytics presentation, data accessibility, and interactive business intelligence. Machine learning models are not retrained dynamically by the API.

## 🎯 Project Objectives

- Demonstrate end-to-end full-stack development.
- Present complex analytical insights through intuitive visualizations.
- Integrate data analytics with modern web technologies.
- Showcase business intelligence and dashboard development capabilities.
- Provide a deployment-ready professional analytics portfolio.

## 👨‍💻 Developer

**Boddapati Venkata Sumanth**

Data Analytics | Business Intelligence | Full-Stack Development

- **GitHub:** [venkatasumanth987-ui](https://github.com/venkatasumanth987-ui)
- **Original Analytics Repository:** [Data Analytics](https://github.com/venkatasumanth987-ui/Data-Analytics)

---

**ANALYTIX — Explore Data. Discover Patterns. Drive Decisions.**

Developed with a passion for data, analytics, and modern technology.
