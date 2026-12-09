# Full-Stack MERN Application - Pro - Tasker
A full-stack task and project management web application built with React, Vite, Tailwind CSS, Node.js, Express, and MongoDB. Users can register and log in, create and manage projects, organize and update tasks.

## Live Demo

- Frontend: - https://fullstack-pro-tasker-project-1.onrender.com
- Backend API: - https://fullstack-pro-tasker-project.onrender.com

## Features

- **Authentication:** User registration and login with token-based authorization.
- **Project Management:** Create, view, update, and delete projects in a responsive dashboard grid.
- **Task Management:** View tasks within a project, create new tasks, and update task details or completion/status.

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, React Router
- **Backend:** Node.js, Express, Mongoose, MongoDB, JWT, CORS
- **Deployment:** Render (Static Site for frontend + Web Service for backend)

---

## Local Setup & Running Locally

### Prerequisites

- **Node.js** (v18 or higher) and **npm**
- **MongoDB** (a MongoDB Atlas cluster URI or a local MongoDB instance)

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd <your-repository-folder>

### 2. Backend Setup 
- Navigate to backend/server directory and install dependencies.
- Start backend server

### 3. Front-end Setup
- navigate to frontend/directory and install dependencies.
- Start the Vite development Server.



### Endpoints-

| Resource | Method | Endpoint | Auth | Description |
| :--- | :--- | :--- | :--- | :--- |
| Users | `POST` | `/api/users/register` | Public | Register a new user account and return a JWT token and user details. |
| Users | `POST` | `/api/users/login` | Public | Authenticate an existing user and return a JWT token and user details. |
| Projects | `GET` | `/api/projects` | Required | List all projects belonging to the authenticated user. |
| Projects | `GET` | `/api/projects/:projectId` | Required | Get details for a single project owned by the authenticated user. |
| Projects | `POST` | `/api/projects` | Required | Create a new project owned by the authenticated user. |
| Projects | `PUT` | `/api/projects/:projectId` | Required | Update a project's title, description, or metadata. |
| Projects | `DELETE` | `/api/projects/:projectId` | Required | Delete a project and its associated tasks. |
| Tasks | `GET` | `/api/projects/:projectId/tasks` | Required | Fetch all tasks belonging to a specific project. |
| Tasks | `POST` | `/api/projects/:projectId/tasks` | Required | Create a new task within a specific project. |
| Tasks | `PUT` | `/api/tasks/:taskId` | Required | Update a task's title, description, status, or due date. |
| Tasks | `DELETE` | `/api/tasks/:taskId` | Required | Delete a task from a project. |