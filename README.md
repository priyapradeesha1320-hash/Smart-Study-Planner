# Smart Study Planner

A beginner-friendly MERN Stack application for creating and tracking personal
study sessions. Each user sees only their own sessions.

## Technologies

- React + Vite
- React Router
- Fetch API
- Node.js + Express
- MongoDB + Mongoose
- bcryptjs for password hashing
- JSON Web Tokens (JWT)

## Features

- Register, login and logout
- Protected dashboard pages
- Add, view, edit and delete study sessions
- Mark sessions completed or pending
- Today's sessions, Due Now and Overdue labels
- Daily completed-session and minutes summary
- Per-user data protection

## Project Structure

```text
smart-study-planner/
  client/       React frontend
  server/       Express API
  README.md
```

## Run Locally

### 1. Requirements

- Node.js 18 or newer
- npm
- MongoDB local installation or MongoDB Atlas

### 2. Install dependencies

From the project root:

```powershell
npm run install-all
```

### 3. Configure environment variables

Copy `server/.env.example` to `server/.env` and update:

```text
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
CLIENT_URL=http://localhost:5173
```

Copy `client/.env.example` to `client/.env` and update if needed:

```text
VITE_API_URL=http://localhost:5000/api
```

Do not commit `.env` files.

### 4. Start the backend

```powershell
npm run server
```

### 5. Start the frontend

Open another terminal:

```powershell
npm run client
```

Open `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/sessions` | Get current user's sessions |
| POST | `/api/sessions` | Add a session |
| GET | `/api/sessions/:id` | Get one owned session |
| PUT | `/api/sessions/:id` | Edit one owned session |
| DELETE | `/api/sessions/:id` | Delete one owned session |

All `/api/sessions` endpoints require:

```text
Authorization: Bearer <JWT_TOKEN>
```

## Test Login

Create an account through the Register page. Use that email/password to login.
No sample account is included because credentials should not be committed.

## Postman Test Flow

1. `POST /api/auth/register`
2. Copy the returned `token`
3. Add `Authorization: Bearer <token>` to session requests
4. Test create, list, get, update and delete
5. Try a session request without the token and confirm it returns `401`

## AI-Assisted Development

The project was developed with AI assistance. Example prompts used:

1. "Create a beginner-friendly MERN Smart Study Planner with JWT authentication,
   Mongoose validation and per-user CRUD."
2. "Add React pages for register, login, dashboard and add/edit session using
   React Router, useState, useEffect and Fetch API."
3. "Review the project for beginner mistakes and explain every correction."

AI output was checked by reviewing schema/API behavior, running builds, and
testing the frontend and server routes.

## Deployment Notes

- MongoDB Atlas: create a database cluster and use its connection string as
  `MONGODB_URI`.
- Backend: deploy `server/` to a free Node hosting service.
- Frontend: deploy `client/` to a free static hosting service.
- Set `VITE_API_URL` to the deployed backend URL ending in `/api`.
- Set `CLIENT_URL` to the deployed frontend URL.

## Submission Checklist

- GitHub repository contains `client/` and `server/`
- `.env` and `node_modules/` are not committed
- README contains setup steps and API endpoints
- Register/login and all session CRUD operations were tested
- 4-6 screenshots are captured from the running app
