import json, os
from pathlib import Path
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
app = FastAPI(title="ANALYTIX API", version="2.0.0")
origins = os.getenv("CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173").split(",")
app.add_middleware(CORSMiddleware, allow_origins=[x.strip() for x in origins], allow_methods=["GET"], allow_headers=["*"])
DATA = json.loads((Path(__file__).parent / "datasets/workspace.json").read_text(encoding="utf-8"))
@app.get("/api/health")
def health(): return {"status":"ok"}
@app.get("/api/workspace")
def workspace(): return DATA
@app.get("/api/datasets/{name}")
def dataset(name: str):
    if name not in DATA: raise HTTPException(404, "Unknown dataset")
    return DATA[name]
@app.get("/api/sales/summary")
def sales_summary(region: str = "All"):
    rows = [r for r in DATA["sales"] if region == "All" or r["Region"] == region]
    revenue = sum(r["Revenue"] for r in rows)
    orders = len({r["Order ID"] for r in rows})
    return {"revenue":round(revenue,2),"orders":orders,"units":sum(r["Units Sold"] for r in rows),"average_order":round(revenue/orders,2) if orders else 0}
static = Path(__file__).parent.parent / "frontend/dist"
if static.is_dir(): app.mount("/", StaticFiles(directory=static, html=True), name="frontend")
