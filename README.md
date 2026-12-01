# Esakki Raja — Dynamic Digital Marketing Portfolio

Public React portfolio plus a private Django admin CMS. All visible content is stored in the database and edited from `/admin` without changing source code.

## Resume source

Seeded from `cv 1 new.docx` for **Esakki Raja** (Tirunelveli). Missing campaign/service details use clearly placeholder copy so they can be replaced in the dashboard.

## Local setup (SQLite)

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_portfolio
python manage.py runserver
```

```powershell
cd frontend
npm install
npm run dev
```

- Public site: http://127.0.0.1:5173
- Admin login: http://127.0.0.1:5173/admin/login
- Username: `admin`
- Password: `Admin@12345`

Optional PostgreSQL: start `docker compose up -d db`, set `DATABASE_URL` in `backend/.env`, then migrate and seed again.

## File layout

Each public section and each admin module lives in its own file under `frontend/src/components/sections` and `frontend/src/pages/admin`. Django models, serializers and views are split the same way under `backend/portfolio`.
