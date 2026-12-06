# TaskFlow – Frontend

React single-page app for TaskFlow, a task manager where users register, log in
and manage their own tasks. It talks to a Node/Express REST API (backend in a
separate folder/repo).

## Features
- User registration and login with JWT authentication
- Protected routes (dashboard is only visible when logged in)
- Create, edit, complete and delete tasks
- Filter tasks by status (all / active / done) and set priority levels
- Global auth state with React Context
- Responsive layout for desktop and mobile

## Tech stack
React 18 · Vite · React Router · Axios · Context API · CSS

## Project structure
src/
├── api.js              # Axios instance with token interceptor
├── context/            # AuthContext (login state)
├── components/         # ProtectedRoute, TaskForm, TaskItem
└── pages/              # Login, Register, Dashboard

## Getting started
1. Clone the repo and open the frontend folder
2. Install dependencies: `npm install`
3. Start the dev server: `npm run dev`
4. Open http://localhost:5173

The backend must be running on http://localhost:5000. Vite proxies `/api`
requests to it, so no extra CORS setup is needed in development.

## What I learned
- Managing global state with Context API
- Protecting routes in React Router
- Handling JWT tokens with Axios interceptors
- Building controlled forms and handling loading/error states
