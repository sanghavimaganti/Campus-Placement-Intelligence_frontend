# Campus Placement Intelligence - Java Full Stack Frontend

A modern, high-performance **React 18 + Vite + Tailwind CSS** dashboard powered by a **Java 21 + Spring Boot 3.4** backend for campus placement officers, recruiters, and students.

---

## Key Modules & Advanced Features

1. **Executive Placement Overview & KPIs**:
   - Total Enrolled Students, Conversion Rate %, Cohort Average CGPA, Highest Package (LPA), and Active Drive count.
   - Interactive Recharts analytics + **Placement Readiness Leaderboard (Top 10)** + **Top Corporate Drives Funnel**.

2. **Placement Screening & Eligibility Engine**:
   - Debounced real-time multi-criteria screening (CGPA, 10th & 12th marks, active & historical backlogs, branches, gender, skills).
   - Corporate presets + one-click styled **Excel (.xlsx)** and **CSV** exports via Apache POI & Commons CSV.

3. **Hiring Pipeline & Drive Management**:
   - Full CRUD for Corporate Recruitment Drives (*Super Dream*, *Dream*, *Core*).
   - Interactive **Hiring Pipeline Stage Selector** (`Applied` -> `Shortlisted` -> `Interview Scheduled` -> `Selected` -> `Rejected`) with automatic student placement status sync.

4. **Student Portal & 5-Pillar Readiness Breakdown**:
   - Cohort Rank & Percentile badge, 5-pillar Readiness Score breakdown, drive registration/withdrawal, and live **What-If Career Simulator**.

5. **Student Master Directory & Cohort Bulk Import**:
   - Search, filter, create, edit, delete, and export students, plus drag-and-drop CSV/Excel bulk ingestion.

---

## Local Setup & Development

```bash
npm install
npm run dev
```

Configure backend URL in `.env` (defaults to `http://localhost:8000/api`):
```env
VITE_API_URL=http://localhost:8000/api
```

---

## Deploying to Vercel

1. Connect `https://github.com/sanghavimaganti/Campus-Placement-Intelligence_frontend` in [Vercel](https://vercel.com).
2. Framework Preset: **Vite** (`npm run build` -> `dist`).
3. Set Environment Variable `VITE_API_URL` to your deployed Java Spring Boot backend `/api` URL.
