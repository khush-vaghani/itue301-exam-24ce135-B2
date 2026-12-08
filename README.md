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

The server starts only after MongoDB connects successfully and listens on port `5000` by default. The start script uses `node --tls-max-v1.2 server.js` for compatibility with the current Atlas/network TLS negotiation. This keeps TLS certificate validation enabled; it does not disable TLS or certificate checks. Do not change the working Atlas connection string.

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

## Task 1 implementation

Task 1 adds the frontend architecture and temporary development fixtures:

- `AuthContext` exposes `customer`, `token`, `role`, `login()`, and `logout()`.
- `ProtectedRoute` protects booking, parcel-list, and agent routes.
- React Router routes `/`, `/book`, `/my-parcels`, and `/agent`.
- Customers and agents can be tested with temporary development accounts on the login page.
- `ParcelCard` displays parcel information, status colours, conditional EXPRESS tags, and booking-only cancellation.
- Booking charge estimates are calculated during rendering using the required formula.
- Temporary hub and parcel fixtures demonstrate the five parcel statuses.
- `AgentPanel` is eagerly imported to preserve the Task 2 bundle-size baseline.

Temporary frontend accounts:

```text
Customer: customer@example.com / customer123
Agent:    agent@example.com / agent123
```

These accounts and fixtures must be removed when real authentication and parcel APIs are integrated in Task 2. No frontend booking is saved to MongoDB in Task 1.

## Task 4 MongoDB and Mongoose schemas

The backend now contains three Mongoose models using explicit collection names:

- `Customer`: required name, unique lowercase email with format validation, hidden password, optional phone, and `customer`, `agent`, or `admin` role.
- `Hub`: required name, city, six-digit pincode validation, and operational flag.
- `Parcel`: unique tracking ID, Customer and Hub references, destination, 0.1–30 kg weight validation, standard/express service, non-negative charge, and parcel status flow.

All three schemas use timestamps. Parcel declares the compound index `{ customerId: 1, createdAt: -1 }` to efficiently retrieve a customer's newest parcels. The model-level unique declarations provide the intended unique indexes when synchronized with MongoDB.

### Hub seed

The idempotent seed script checks or updates the three required hubs without deleting existing data:

```powershell
cd backend
npm run seed
```

### Parcel rules

Standard charge is `₹50 + (₹20 × weightKg)`. Express charge multiplies that amount by `1.5`, with the result rounded using `Math.round()`. Tracking IDs use the `SP` prefix, a timestamp, and random characters; the database unique index remains the final uniqueness guarantee.

Allowed forward status transitions are exactly:

```text
booked → in-transit → out-for-delivery → delivered
```

Backward, skipped, repeated, and cancelled-status transitions are rejected. Cancellation transitions are reserved for the later Task 3 implementation.

### Task 4 verification

Database-independent `validateSync()` and utility checks passed for required fields, email and pincode formats, role/service/status enums, weight and charge limits, defaults, timestamps, collection names, references, hidden customer passwords, unique declarations, the compound index, charge calculations, tracking IDs, and status transitions.

Atlas connectivity and hub seeding were initially pending during schema-only development; the current Task 3 verification section records the later successful connection and seed results.

## Task 3 API implementation

The backend now starts only after MongoDB connects and exposes these REST endpoints:

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/v1/auth/register` | Public |
| POST | `/api/v1/auth/login` | Public |
| GET | `/api/v1/hubs` | Public |
| PATCH | `/api/v1/hubs/:id` | Agent |
| POST | `/api/v1/parcels` | Customer |
| GET | `/api/v1/parcels/my` | Customer |
| PATCH | `/api/v1/parcels/:id/cancel` | Authenticated owner |
| PATCH | `/api/v1/parcels/:id/status` | Agent |

Protected requests require:

```text
Authorization: Bearer <JWT returned by /auth/login>
Content-Type: application/json
```

Successful responses use `{ "success": true, "data": {} }`. Errors use `{ "success": false, "message": "..." }`; validation errors may also include an `errors` array.

Example requests:

```http
POST http://localhost:5000/api/v1/auth/register
Content-Type: application/json

{
  "name": "Demo Customer",
  "email": "disposable@example.com",
  "password": "use-a-disposable-password",
  "phone": "9000000000"
}
```

```http
POST http://localhost:5000/api/v1/auth/login
Content-Type: application/json

{
  "email": "disposable@example.com",
  "password": "use-a-disposable-password"
}
```

```http
POST http://localhost:5000/api/v1/parcels
Authorization: Bearer <customer-token>
Content-Type: application/json

{
  "originHubId": "ACTUAL_OPERATIONAL_HUB_ID",
  "destinationCity": "Surat",
  "weightKg": 2,
  "serviceType": "express"
}
```

```http
PATCH http://localhost:5000/api/v1/parcels/TRACKING_ID/cancel
Authorization: Bearer <customer-token>
```

```http
PATCH http://localhost:5000/api/v1/parcels/PARCEL_ID/status
Authorization: Bearer <agent-token>
Content-Type: application/json

{
  "status": "in-transit"
}
```

Middleware runs in this order: request logger, CORS, JSON parsing, API routers, not-found handler, and global error handler. The logger records final status and elapsed time with `res.on('finish')`. Authentication verifies Bearer JWTs using `JWT_SECRET`, and role authorization runs after authentication.

### Task 3 database and API verification

The current Atlas connection was verified successfully. `npm run seed` connected and checked three hubs. A direct database check confirmed three hubs, one non-operational hub, the unique Customer email index, the unique Parcel tracking ID index, and the Parcel `{ customerId: 1, createdAt: -1 }` index.

Live API testing used disposable accounts. Public registration forced the role to `customer`; a second account was changed to `agent` directly in MongoDB for protected-role testing. Password hashing, safe responses, duplicate registration, login failures, missing/invalid/expired JWTs, role restrictions, hub operations, parcel validation, server-side charge calculation, ownership, cancellation, sequential status flow, and unknown-route handling were tested.

Actual automated result: **29/29 assertions passed**. Additional live checks passed: health endpoint HTTP 200 and malformed JSON HTTP 400. Logger output showed actual 201, 200, 400, 401, 403, and 404 responses with response times.

### Thunder Client workflow

1. Start the backend with `cd backend; npm start`.
2. Send `GET http://localhost:5000/api/v1/hubs` and copy an operational hub `_id`.
3. Register a disposable customer and log in to copy its JWT.
4. Register a second disposable account, change only its role to `agent` directly in Atlas, then log in to copy the agent JWT.
5. Use the customer JWT for parcel booking, listing, and cancellation.
6. Use the agent JWT for hub toggling and one-step parcel status updates.
7. For screenshots, capture the 201 parcel response, a 400/409 response, and the saved Parcel document in Atlas Data Explorer. Redact JWTs, passwords, and connection details.

### Richardson Maturity Model

Level 2: The API uses resource-based URLs, HTTP methods and appropriate HTTP status codes.
It does not implement HATEOAS links, so it does not reach Level 3.

## Task 5: cache and asynchronous notifications

`backend/config/cache.js` exports one shared node-cache instance with a 60-second TTL. Public `GET /api/v1/hubs` uses the `hubs:all` key and returns `X-Cache: MISS` after a MongoDB read or `X-Cache: HIT` when served from memory. Successful agent hub toggles delete this key; failed updates do not invalidate it. Customer-specific parcel data is not cached.

Parcel booking emits `parcel-booked` through one shared custom EventEmitter after MongoDB saves the parcel. The listener receives the saved tracking ID, destination city, and customer email read from the authenticated account. It simulates notification processing for two seconds asynchronously, so the booking response does not wait for completion. No external SMS service is connected.

### Three-instance scaling analysis

With three backend instances, node-cache is local to each process, so cache contents can differ or become stale across instances. An in-process EventEmitter cannot deliver events to other instances, and pending events can be lost if a process crashes. Use shared Redis for caching and a durable queue such as RabbitMQ or BullMQ with Redis for notifications. External shared state and jobs let API instances scale horizontally without relying on process-local state.

### Task 5 measurements and evidence

Cache timing measurements must be recorded from actual MISS and HIT HTTP requests. No reliable three-pair measurement is recorded yet, so no timing values or averages are claimed. For evidence, use Thunder Client to GET `/api/v1/hubs` once for `X-Cache: MISS`, repeat for `X-Cache: HIT`; after an agent toggles a hub, the next GET should be MISS. Capture the status and response-time display for each request and calculate the averages from those six actual results.

For notification evidence, book a parcel in Thunder Client while viewing the backend console. Capture the actual 201 request logger line and `[NOTIFY] start` / `[NOTIFY] done` output, showing that the response log precedes completion. Screenshots should be captured directly from Thunder Client and the console; none are fabricated here.
