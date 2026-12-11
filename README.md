# Resume Analyzer

A full-stack resume analysis application built with the MERN stack and TypeScript.

## Repository structure

```text
resume-analyzer/
├── frontend/   # React + TypeScript application
├── backend/    # Node.js + Express + TypeScript API
├── docs/       # Product, architecture and engineering documentation
├── .editorconfig
├── .gitignore
└── README.md
```

## Technology direction

### Frontend
- React + TypeScript
- Tailwind CSS
- Redux Toolkit for genuinely shared client state
- Zod for runtime validation
- Chart.js
- Lucide icons

### Backend
- Node.js + Express + TypeScript
- MongoDB + Mongoose
- Short-lived JWT access tokens with refresh sessions
- Argon2id password hashing

## Getting started

This archive contains the approved repository and folder scaffold only. Application
initialization, dependency selection, environment configuration, Docker, and the
health endpoint are intentionally left for the project foundation checkpoints.

See the `frontend/` and `backend/` folders for the planned module boundaries.

## Important

- Do not commit `.env` files, secrets, credentials, uploaded resumes, or private user data.
- Keep real secrets server-side.
- Update the project handbook and decision log when an architectural decision changes.
