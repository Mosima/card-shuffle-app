# Shuffle & Sort — a MERN-style card deck app

A small full-stack app for shuffling and sorting a standard 52-card deck.
The **backend** (Node.js + Express + TypeScript) owns the deck state and all
shuffling/sorting logic. The **frontend** (React + TypeScript + Tailwind CSS)
is a functional-components-and-hooks UI styled like a felt card table. Added Tailwind for quick styling.

```
card-shuffle-app/
├── backend/     Express + TypeScript API
└── frontend/    React + TypeScript + Tailwind UI (Vite)
```

## How it works

- The backend keeps an in-memory deck (no database needed for this demo).
- `POST /api/shuffle` runs a **Fisher-Yates shuffle**.
- `POST /api/sort` picks **at random** between two different sorting
  algorithms — a classic **bubble sort** and a **quick sort** — both
  implemented from scratch in `backend/src/sorting.ts`, and reports back
  which one ran.
- `GET /api/deck` returns the current deck; `POST /api/reset` restores a
  fresh, sorted deck.
- The frontend calls these endpoints and re-renders the deck, showing which
  action/algorithm was just used.

## Running it locally

You'll need Node.js 18+ installed.

### 0. Clone the repo

```bash
git clone https://github.com/Mosima/card-shuffle-app.git
cd card-shuffle-app
```

### 1. Backend

```bash
cd backend
npm install
npm run dev
```

This starts the API on `http://localhost:4000`.

### 2. Frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

This starts the Vite dev server on `http://localhost:5173` and proxies
`/api/*` requests to the backend (see `frontend/vite.config.ts`), so just
open `http://localhost:5173` in your browser.

### Production build

```bash
# backend
cd backend && npm run build && npm start

# frontend
cd frontend && npm run build && npm run preview
```

## API reference

| Method | Path          | Description                                      |
| ------ | ------------- | ------------------------------------------------- |
| GET    | `/api/deck`   | Returns the current deck and last action taken     |
| POST   | `/api/shuffle`| Shuffles the deck (Fisher-Yates)                   |
| POST   | `/api/sort`   | Sorts the deck (randomly: bubble sort or quick sort)|
| POST   | `/api/reset`  | Resets to a fresh, sorted 52-card deck             |
| GET    | `/api/health` | Health check                                       |
