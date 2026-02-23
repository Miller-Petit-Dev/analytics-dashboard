# Analytics Dashboard

Full‑stack business analytics dashboard: a **FastAPI** backend that serves KPI + sales aggregates, and a **Vite + React** frontend that renders interactive charts.

## Architecture

- `apps/api` — FastAPI service (`/kpis`, `/sales`, `/health`)
- `apps/web` — Vite + React UI (Recharts)

## Run locally

### Backend

```bash
cd apps/api
python3 -m venv venv
source venv/bin/activate
python -m pip install -r requirements.txt
python -m uvicorn main:app --reload --port 8000
```

API docs: `http://127.0.0.1:8000/docs`

### Frontend

```bash
cd apps/web
npm install
npm run dev
```

Frontend: `http://127.0.0.1:5173`

## Environment variables

### Frontend (`apps/web`)

Copy the example file:

```bash
cp .env.example .env
```

`VITE_API_BASE_URL` points the UI to the backend:

- Local: `http://127.0.0.1:8000`
- Production: your public API URL (e.g. Render)

> Vite exposes only variables prefixed with `VITE_`.

### Backend (`apps/api`)

Optional CORS configuration:

- `ALLOWED_ORIGINS="*"` (default)
- Or a comma-separated list: `ALLOWED_ORIGINS="https://your-ui.vercel.app,http://localhost:5173"`

## CI

GitHub Actions workflow is included in `.github/workflows/ci.yml`.

## Endpoints

- `GET /` → status
- `GET /health` → health check
- `GET /kpis` → KPI metrics (JSON)
- `GET /sales` → monthly sales series (JSON)
