# FitMirror

FitMirror is a fashion-tech prototype for exploring clothing before buying. Its long-term goal is to let a customer preview a garment on their own photo, understand a clearly qualified fit estimate, and compare the original and try-on images.

## Current progress

**Stage 1 of 9: homepage — complete.**

This release contains the responsive React homepage and project setup. It does not upload photographs, generate try-on images, or estimate garment fit. The artwork is an illustration, not an AI result. Those features will be added in later stages using a real virtual try-on provider or an explicitly labelled demo mode.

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

1. Homepage and frontend foundation — complete.
2. Customer photo upload and local preview.
3. Garment image upload and preview.
4. Django REST API and temporary image handling.
5. Modular integration with a real virtual try-on provider.
6. Measurement-based fit estimates with an explanation or an insufficient-data result.
7. Original/product/result comparison and downloads.
8. End-to-end testing.
9. Deployment preparation and privacy review.
