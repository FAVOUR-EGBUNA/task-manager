# Personal Task Manager

A full-stack MERN application for managing personal tasks with categories, JWT authentication, and soft delete functionality.

## Tech Stack

- **Frontend:** React, TypeScript, Tailwind CSS, Vite, React Router
- **Backend:** Node.js, Express, TypeScript
- **Database:** MongoDB Atlas
- **Auth:** JWT, bcrypt

## Features

### Task Management
- Create, read, update and delete tasks
- Soft delete — deleted tasks are moved to trash, not permanently removed
- Restore deleted tasks from trash
- Permanently delete tasks from trash
- Edit existing task details (title, description, due date, category)
- Filter tasks by category (Work, Personal, Urgent)
- Filter tasks by status (Completed, Pending)
- Form validation (all fields required, due date cannot be in the past)
- Mark tasks as complete/incomplete

### Authentication & Users
- User registration and login with JWT
- Passwords hashed with bcrypt
- Protected routes — only logged-in users can access the app
- Tasks are private to each user (fully isolated)
- Profile page to update name and password
- Show/hide password toggle on all auth forms
- Persistent login session (JWT stored in localStorage)

## Git Branching
- Feature developed on dedicated branch `feature/soft-delete`
- Merged into `main` after feature completion and testing

## Project Structure
task-manager/

├── client/   # React frontend

└── server/   # Express backend

## Setup Instructions

### Prerequisites
- Node.js installed
- MongoDB Atlas account

### Backend Setup
```bash
cd server
npm install
```

Create a `.env` file in the `server` folder:
PORT=5000

MONGO_URI=your_mongodb_atlas_connection_string

JWT_SECRET=your_jwt_secret_key

Then run:
```bash
npm run dev
```

### Frontend Setup
```bash
cd client
npm install
npm run dev
```

Open your browser at `http://localhost:5173`

## API Routes

### Auth
- `POST /auth/register` — register a new user
- `POST /auth/login` — log in and receive a JWT

### User
- `GET /user/me` — get logged-in user's profile (protected)
- `PUT /user/me` — update name/password (protected)

### Tasks (all protected, scoped to logged-in user)
- `GET /tasks` — get all active tasks
- `GET /tasks/trash` — get trashed tasks
- `POST /tasks` — create a task
- `PUT /tasks/:id` — update a task
- `PUT /tasks/:id/restore` — restore a trashed task
- `DELETE /tasks/:id` — soft delete a task (move to trash)
- `DELETE /tasks/:id/permanent` — permanently delete a task

## Known Issues

- No password reset via email (profile page allows direct password change instead)
- JWT stored in localStorage rather than httpOnly cookies