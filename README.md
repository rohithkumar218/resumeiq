# ResumeIQ – AI ATS Resume Analyzer & Builder

Full-stack web application built with **React + TypeScript + Vite + Tailwind CSS + Recharts** on the frontend and **FastAPI + SQLAlchemy + Pydantic + Alembic + PyMuPDF + python-docx** on the backend.

## Architecture & Core Modules

- **Authentication & Account Management**: JWT-based sign-up, login, profile updates, password change, and account deletion with `bcrypt` hashing.
- **Quick ATS Readiness Score (`/quick-ats`)**: Separate job-description-free PDF readiness evaluator (`POST /api/ats/quick-score`) returning a deterministic 0–100 score, readiness band, category breakdown, strengths, gaps, and targeted fixes without writing to disk or the database.
- **Resume Analyzer (`/analyze`)**: Authenticated resume upload & parsing (PDF via PyMuPDF, DOCX via `python-docx`) with MIME, magic-byte, size, and path-traversal checks, extracted-info inspection (`Overview`, `Sections`, `Raw Text`), role presets, and deterministic job-description compatibility scoring (`POST /api/analyses`).
- **Resume Builder (`/resume-builder`)**: Multi-section editor, live A4 preview, 8 layout templates (with ATS-friendly vs. visual labels), font/accent customization, section ordering/visibility, account-scoped CRUD + duplicate, and selectable-text A4 PDF export (`/api/resume-builder/resumes*`).
- **Grounded AI Resume Improver (`/improver`)**: Provider-abstracted LLM integration (`ai_service.py`) for summaries, bullets, projects, and tailoring tips with rate limiting and deterministic fallback when no external API key is configured.
- **Dashboard, Results & History (`/dashboard`, `/analysis/:id`, `/history`)**: Recharts trend/breakdown visualizations, keyword/skill gap views, search/filter/reanalyze history, and SQLite/PostgreSQL persistence.

## End-to-End Process

### 1. Account & Workspace Entry
1. Register or sign in via `/register` or `/login` (`resumeiq_session_token` is attached automatically by `apiClient` as `Authorization: Bearer <token>`).
2. Land on `/dashboard` (`Overview`) and use the sidebar to switch between **ATS Score**, **Resume Builder**, **Analyze Resume**, **My Resumes**, **Analysis History**, **AI Resume Improver**, and **Settings**.

### 2. Quick ATS Readiness Score Flow (No Job Description Required)
1. Open **ATS Score** (`/quick-ats`).
2. Drag-and-drop or browse for a `.pdf` resume (validated client-side before upload).
3. `POST /api/ats/quick-score` validates extension, MIME type, size cap, and `%PDF-` signature, extracts text via a temporary file that is deleted immediately, and returns the deterministic readiness report.
4. Filter categories (**All Categories** / **Needs Attention**), expand per-category **Fixes**, copy the report summary, or jump to **Analyze Against Job Description**.

### 3. Resume Analyzer Flow (Job-Specific ATS Scoring)
1. Open **Analyze Resume** (`/analyze`).
2. Upload a new PDF/DOCX file (`POST /api/resumes/upload`) or pick an existing resume from **Select Uploaded Resume**.
3. Confirm the 4-step readiness strip (**Resume selected**, **Extractable text**, **Job title**, **Job description**), copy the extracted email if needed, and review **Overview**, **Sections**, or **Raw Text**.
4. Enter a target job title and job description (or pick a quick role preset), submit `POST /api/analyses`, and inspect the breakdown at `/analysis/:id`.

### 4. Resume Builder & PDF Export Flow
1. Open **Resume Builder** (`/resume-builder`).
2. Filter the 8-layout gallery (**All (8)** / **ATS-Friendly (6)**), preview templates against your current draft, and switch layouts without losing entered fields.
3. Edit personal details, summary, experience, education, projects, skills, and additional sections; reorder or hide sections; adjust font family and accent color.
4. Save or update drafts (`POST` / `PUT /api/resume-builder/resumes`), duplicate or delete resumes (`POST .../duplicate`, `DELETE ...`), and download an A4 PDF (`GET /api/resume-builder/resumes/{id}/pdf`).

## Local Setup & Verification

### 1. Backend
```powershell
cd C:\Users\rohit\resumeiq\backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
alembic upgrade head
python -m pytest -v
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### 2. Frontend
```powershell
cd C:\Users\rohit\resumeiq\frontend
npm install
npm run typecheck
npm run build
npm run dev
```

## Safety & Migration Notes
- Do **not** delete or recreate existing SQLite databases, backups, or `uploads/` files during feature updates.
- Back up your database before applying new Alembic revisions (such as `0005_create_builder_resumes_table` for `builder_resumes`).
- Keep uploaded resume files (`resumes` table) and built resume drafts (`builder_resumes` table) isolated per `user_id`.

## Deployment Notes
- **Frontend**: Deploy `frontend/` to Vercel with `VITE_API_BASE_URL` pointing to your backend API.
- **Backend & Database**: Deploy `backend/` to Render with a managed PostgreSQL `DATABASE_URL` and environment variables from `.env.example`.
