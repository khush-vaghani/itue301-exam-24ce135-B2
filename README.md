# SwiftParcel — Courier Booking & Tracking System

SwiftParcel is an ITUE301 AWDF Set A practical-examination project for booking parcels, tracking delivery progress, and supporting courier status updates. Phase 1 contains the React/Vite frontend and Express/Mongoose backend foundation only.

## Technology stack

- Frontend: React, Vite, JavaScript, React Router, plain CSS
- Backend: Node.js, Express.js, CommonJS
- Database: MongoDB Atlas with Mongoose
- Supporting packages prepared for later phases: JWT, bcrypt, node-cache
- API testing: Thunder Client in VS Code

## Project structure

```text
SwiftParcel/
├── frontend/
│   ├── src/{components,pages,context,services}/
│   ├── src/App.jsx
│   ├── src/main.jsx
│   ├── .env.example
│   └── package.json
├── backend/
│   ├── config/db.js
│   ├── {models,controllers,routes,middleware,events,listeners,scripts}/
│   ├── server.js
│   ├── .env.example
│   └── package.json
├── screenshots/
├── .gitignore
└── README.md
```

## MongoDB Atlas setup

1. Sign in to MongoDB Atlas and create or select a project.
2. Create a free-tier cluster if needed, then create a database user and save its username and password.
3. In Network Access, add the IP address of the computer that will run the backend. Use `0.0.0.0/0` only if appropriate for your controlled academic test environment.
4. Select Connect → Drivers, copy the Node.js connection string, and replace its placeholders in `backend/.env`.
5. Keep the database name as `swiftparcel` in the URI. Do not commit `backend/.env`.

## Environment variables

Copy the example values as a starting point:

```powershell
Copy-Item frontend/.env.example frontend/.env
Copy-Item backend/.env.example backend/.env
```

Set the real MongoDB Atlas URI manually in `backend/.env`. Set a unique random `JWT_SECRET`; the local placeholder created during initialization is only for local setup and should be replaced if desired. Actual `.env` files are ignored by Git, while `.env.example` files remain trackable.

## Run the frontend

```powershell
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite, normally `http://localhost:5173`.

## Run the backend

```powershell
cd backend
npm install
npm start
```

The server starts only after MongoDB connects successfully and listens on port `5000` by default.

## Thunder Client testing

1. Install the Thunder Client extension in VS Code.
2. Start the backend after setting a valid Atlas URI.
3. Create a new request with method `GET` and URL `http://localhost:5000/api/v1/health`.
4. Send the request. A successful response is JSON with `success: true` and the message `SwiftParcel API is running`.

## Examination documentation placeholders

### Richardson Maturity Model

To be documented after the complete REST API is implemented.

### Bundle-size measurements

To be measured after the frontend feature set is complete. No measurement is recorded in Phase 1.

### Cache-response timings

To be measured after caching is implemented. No measurement is recorded in Phase 1.

### Scaling analysis

To be documented after the API, database, caching, and asynchronous event-processing design is complete.

## Phase 1 scope

This phase intentionally does not include React pages, Mongoose schemas, authentication, parcel booking, tracking, caching logic, or business events.
