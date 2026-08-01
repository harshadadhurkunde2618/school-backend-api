# school-backend-api

Express + MongoDB REST API for Sunrise Valley International School — serves notices, results, and events to the frontend.

## Setup

```bash
npm install
cp .env.example .env
# edit .env and paste your MongoDB Atlas connection string
npm run seed     # populates sample data
npm run dev      # starts server on http://localhost:5000
```

## Getting a free MongoDB URI

1. Go to https://www.mongodb.com/cloud/atlas and create a free account
2. Create a free (M0) cluster
3. Under **Database Access**, create a user with a password
4. Under **Network Access**, allow access from anywhere (`0.0.0.0/0`) for development
5. Click **Connect → Drivers**, copy the connection string, and paste it into `.env` as `MONGO_URI` (replace `<password>` with your actual password)

## Endpoints

| Method | Route | Description |
|---|---|---|
| GET | `/api/results/:rollNumber` | Look up one student's results |
| GET | `/api/results` | List all results (paginated) |
| POST | `/api/results` | Create or update a result |
| GET | `/api/notices` | Get active notices (for homepage ticker) |
| POST | `/api/notices` | Create a notice |
| DELETE | `/api/notices/:id` | Remove a notice |
| GET | `/api/events` | Get upcoming events |
| POST | `/api/events` | Create an event |

## Try it after seeding

```bash
curl http://localhost:5000/api/results/SV-1042
curl http://localhost:5000/api/notices
```

## Connecting the frontend

In your React (or static JS) frontend, point requests at `http://localhost:5000/api/...` during development. Set `CLIENT_ORIGIN` in `.env` to match wherever your frontend runs (e.g. `http://localhost:5173` for Vite) so CORS allows it.
