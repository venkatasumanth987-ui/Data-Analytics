# ANALYTIX Dashboard — Full Stack

Dark-mode business intelligence portfolio by Boddapati Venkata Sumanth. Four modules: sales, customer segmentation, forecasting and data quality, plus data explorer and documentation. Original CSS, animations, SVG charts and dashboard interactions are retained in a React/TypeScript shell; FastAPI serves the original embedded data as JSON. Sales is original assignment data; the other modules use synthetic data and saved analytical outputs. Models are not retrained by the API.

## Local development
From this folder, run in two terminals:

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python -m uvicorn main:app --reload
```

```powershell
cd frontend
npm install
npm run dev
```
Open http://localhost:5173. API docs: http://localhost:8000/docs.

## Deploy (single Render web service)
Push this entire folder to GitHub. In Render create a Docker web service, select your repository and set Root Directory to `ANALYTIX Dashboard` (or the actual folder name). The Dockerfile builds the frontend and serves it with FastAPI on the same origin. Copy the public URL into your GitHub README. No API keys or database required.

## Separate deployment (optional)
Deploy backend as a Python service with `pip install -r requirements.txt` and `uvicorn main:app --host 0.0.0.0 --port $PORT`. Set backend `CORS_ORIGINS` to the frontend URL. Deploy frontend on Vercel with root `frontend`, build `npm run build`, output `dist`, and `VITE_API_URL` set to backend URL.

## API
- GET /api/health
- GET /api/workspace
- GET /api/datasets/{name}
- GET /api/sales/summary?region=All

Original analytics source: https://github.com/venkatasumanth987-ui/Data-Analytics
