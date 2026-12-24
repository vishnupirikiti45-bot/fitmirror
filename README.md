# FitMirror

FitMirror is a fashion-tech prototype for exploring clothing before buying. Its long-term goal is to let a customer preview a garment on their own photo, understand a clearly qualified fit estimate, and compare the original and try-on images.

## Current progress

**Stage 1 of 8: homepage and interface plan — complete.**

This release contains the responsive React homepage and a transparent three-step plan. It does not upload photographs, generate try-on images, or estimate garment fit. The artwork is an illustration, not an AI result. Those features will be added in later stages using a real virtual try-on provider or an explicitly labelled demo mode.

**Website:** [Open FitMirror](https://vishnupirikiti45-bot.github.io/fitmirror/)

## Technologies

- Frontend: React, Vite, JavaScript, CSS
- Planned backend: Python, Django, Django REST Framework
- Planned database: SQLite

## Start the frontend

Requirements: Node.js 20.19+ and npm. This project was checked with Node.js 26 and npm 11.

In PowerShell, from the project folder:

```powershell
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

To make a production build:

```powershell
npm run build
```

## Backend and AI configuration

The Django backend and AI integration are **not implemented in Stage 1**. `backend/requirements.txt` records the planned backend dependencies; there is not yet a Django server to start. The `.env.example` file documents server-side settings for later stages. Copy it to `.env` when the backend is implemented and replace the placeholder values.

Keep any AI provider key in the backend environment as `VTON_API_KEY`. Never put provider secrets in frontend code or in variables prefixed with `VITE_`.

GitHub Actions builds the Vite app and publishes `frontend/dist` to GitHub Pages.

## Planned development stages

1. Homepage and interface plan — complete.
2. Customer and product image uploads.
3. Django REST API and temporary image handling.
4. Investigate and integrate a real virtual try-on provider.
5. Coordinate identity-consistent front, left, right and back generation.
6. Result dashboard and fit information.
7. End-to-end testing.
8. Deployment preparation and privacy review.
