# Rasavika — MERN Portfolio

A responsive React + Vite portfolio frontend with an Express backend starter.

## Requirements
- Node.js 18 or newer
- npm

## Run the frontend
Open a terminal in `client`:
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (normally http://localhost:5173).

## Run the backend
Open a second terminal in `server`:
```bash
npm install
Copy-Item .env.example .env
npm run dev
```
The API normally runs at http://localhost:5000.

## Customize
- Main portfolio content and sections: `client/src/App.jsx`
- Visual styling: `client/src/App.css`
- Minimal global reset: `client/src/index.css`
- Backend API: `server/server.js`

The contact links currently open the user's email, LinkedIn, and GitHub profiles. Confirm every personal detail and achievement before publishing publicly. Add a real resume PDF before adding a resume-download link.
