
import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Analytics Dashboard API",
    version="1.0.0",
    description="Backend service providing KPIs and aggregated sales data."
)
allowed = os.getenv("ALLOWED_ORIGINS", "*")
allowed_origins = [o.strip() for o in allowed.split(",")] if allowed != "*" else ["*"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/kpis")
def get_kpis():
    return {
        "revenue": 125000,
        "users": 3200,
        "churn_rate": 4.5
    }

@app.get("/sales")
def get_sales():
    return [
        {"month": "Jan", "sales": 4000},
        {"month": "Feb", "sales": 7000},
        {"month": "Mar", "sales": 6000},
        {"month": "Apr", "sales": 8000},
        {"month": "May", "sales": 9500},
        {"month": "Jun", "sales": 11000}
    ]


@app.get("/health")
def health():
    return {"status": "healthy"}
