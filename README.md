## AI-Based Expiry Tracking and Alert System for Instant Delivery Dark Stores

This project is a full-stack reference implementation of an AI-assisted expiry tracking system for dark stores (e.g. Zepto, Blinkit, Instamart).

It includes:

- **Frontend**: React + Vite + Tailwind CSS dashboard
- **Backend**: Node.js + Express + MongoDB + JWT + node-cron
- **ML Module**: Simple Python rule-based risk scoring (mirrors Node logic)

### Folder Structure

- `frontend` – React dashboard
- `backend` – Express REST API, MongoDB models, auth, schedulers
- `ml-module` – Python risk scoring module (`risk_model.py`)

### Prerequisites

- Node.js 18+
- npm
- MongoDB running locally (or a MongoDB Atlas URI)
- Python 3.9+ (optional, only for running the standalone ML demo)

### Environment Variables

Create `backend/.env` based on `backend/.env.example`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/expiry-tracker
JWT_SECRET=super-secret-key
JWT_EXPIRES_IN=12h
```

### Installation

From the project root (`freshtrack`):

```bash
npm install
```

This will:

- install root dependencies
- install backend dependencies (`npm install --prefix backend`)
- install frontend dependencies (`npm install --prefix frontend`)

### Running the Project

From the project root:

```bash
npm start
```

This will:

- start the **backend API** on `http://localhost:5000`
- start the **frontend** (Vite dev server) on `http://localhost:3000`

The frontend is configured with a dev proxy so all `/api` calls are forwarded to the backend.

### Seeding Sample Data

1. **Start MongoDB** and the app (`npm start`).
2. Seed a default store manager (for local development):

   - `POST http://localhost:5000/api/auth/seed-manager`

   Example `curl`:

   ```bash
   curl -X POST http://localhost:5000/api/auth/seed-manager
   ```

   This creates:

   - **Email**: `manager@example.com`
   - **Password**: `password123`

3. Log in on the frontend login page using these credentials.

4. Use **"Add Stock Entry"** to add inventory items (risk scores and status will be computed automatically).

### Backend API Overview

Base URL: `http://localhost:5000/api`

#### Authentication

- **POST** `/auth/login`

  Request body:

  ```json
  {
    "email": "manager@example.com",
    "password": "password123"
  }
  ```

  Response:

  ```json
  {
    "token": "JWT_TOKEN",
    "user": {
      "id": "MongoId",
      "name": "Default Manager",
      "email": "manager@example.com",
      "storeId": "STORE-001"
    }
  }
  ```

  Use `Authorization: Bearer JWT_TOKEN` for all inventory endpoints.

#### Inventory

- **POST** `/inventory/add-item`

  Request body:

  ```json
  {
    "productName": "Toned Milk 500ml",
    "SKU": "MILK-500",
    "batchNumber": "B023",
    "manufacturingDate": "2026-03-10",
    "expiryDate": "2026-03-20",
    "quantity": 100,
    "arrivalDate": "2026-03-11"
  }
  ```

  Response example (truncated):

  ```json
  {
    "_id": "665a1...",
    "productName": "Toned Milk 500ml",
    "SKU": "MILK-500",
    "batchNumber": "B023",
    "manufacturingDate": "2026-03-10T00:00:00.000Z",
    "expiryDate": "2026-03-20T00:00:00.000Z",
    "quantity": 100,
    "arrivalDate": "2026-03-11T00:00:00.000Z",
    "storeId": "STORE-001",
    "riskScore": {
      "level": "Medium",
      "score": 0.6
    },
    "status": "Near Expiry"
  }
  ```

- **GET** `/inventory/items`

  Returns a list of all products for the authenticated manager's store.

- **GET** `/inventory/near-expiry?thresholdDays=7`

  Returns an `alerts` array for products expiring in the next N days.

  Response example:

  ```json
  {
    "alerts": [
      {
        "id": "665a1...",
        "productName": "Toned Milk 500ml",
        "SKU": "MILK-500",
        "batchNumber": "B023",
        "expiryDate": "2026-03-18T00:00:00.000Z",
        "daysRemaining": 2,
        "riskLevel": "High",
        "message": "Toned Milk 500ml Batch B023 will expire in 2 day(s). Recommended action: Discount or Transfer."
      }
    ]
  }
  ```

- **DELETE** `/inventory/item/:id`

  Deletes an inventory item belonging to the manager's store.

### Monitoring & Scheduling

- `node-cron` is configured in `backend/server.js` to run every **12 hours**:
  - Recalculates risk scores and statuses for all products using `riskService`
  - Logs a summary with the number of updated items

### Machine Learning / Risk Scoring

The current implementation uses a **rule-based model** (in Node.js) that mimics simple ML-style scoring:

- Inputs:
  - days remaining until expiry
  - current stock quantity
  - simulated sales velocity
- Logic:
  - If `daysRemaining < 3` or projected unsold stock > 50% → **High** risk
  - Else if `daysRemaining < 7` or projected unsold stock > 20% → **Medium** risk
  - Else → **Low** risk

The same logic is mirrored in `ml-module/risk_model.py` for experimentation.

### Frontend Features

- **Login page** – manager authentication via JWT
- **Dashboard overview** – risk summary cards, near-expiry alerts, high-risk watchlist
- **Add new stock entry** – form for capturing product + batch + dates + quantity
- **Product inventory list** – searchable, filterable table with color-coded statuses
- **Near-expiry alerts** – dedicated page with configurable threshold window
- **Risk level visualization** – per-item risk badges and progress bar, plus high/med/low counts

### Running the Python ML Demo (Optional)

```bash
cd ml-module
python risk_model.py
```

This prints sample risk predictions to the console.

