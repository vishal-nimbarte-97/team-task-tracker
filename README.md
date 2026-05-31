# Team Task Tracker API

## Overview

Team Task Tracker API is a RESTful backend application built using Node.js, Express.js, PostgreSQL, Redis, and Docker.

The system supports team-based task management with JWT authentication, role-based access control (RBAC), task status workflows, Redis caching, and containerized deployment.

---

## Tech Stack

* Node.js
* Express.js
* PostgreSQL
* Redis
* JWT Authentication
* Docker & Docker Compose

---

## Features

### Authentication & Authorization

* JWT Access Token Authentication
* Refresh Token Rotation
* Role-Based Access Control (RBAC)

Supported Roles:

* ADMIN
* MANAGER
* MEMBER

### Role Permissions

#### ADMIN

* Manage Users
* Manage Projects
* Manage Tasks

#### MANAGER

* Manage Projects
* Manage Tasks
* Assign Tasks to Members

#### MEMBER

* View Assigned Tasks
* Update Status of Assigned Tasks

---

## Task Workflow

Supported Task Statuses:

```text
TODO
↓
IN_PROGRESS
↓
IN_REVIEW
↓
DONE

ANY ACTIVE STATE
↓
BLOCKED
```

Only the task assignee or a MANAGER can advance task status.

---

## Database Schema

### organizations

Stores organization/workspace information.

### users

Stores users belonging to an organization.

### projects

Stores projects created within an organization.

### tasks

Stores tasks assigned to users.

### refresh_tokens

Stores refresh tokens for JWT rotation.

### task_activity_logs

Stores task status change history.

---

## Database Design Decision

Tasks belong to both an Organization and a Project.

This design was chosen to support multi-tenancy and ensure data isolation between organizations while allowing efficient filtering and authorization checks.

Additionally, indexes were added on:

* status
* assignee_id
* due_date

to improve task retrieval performance.

---

## Redis Caching Strategy

Task list responses are cached in Redis using assignee-specific cache keys.

Example:

```text
tasks:{userId}:{filters}
```

### Cache Invalidation

Cache is invalidated whenever:

* Task Created
* Task Updated
* Task Reassigned
* Task Status Changed

This ensures users always receive fresh data while reducing database load.

---

## API Endpoints

### Auth

| Method | Endpoint                |
| ------ | ----------------------- |
| POST   | /api/auth/login         |
| POST   | /api/auth/register      |
| POST   | /api/auth/refresh-token |
| POST   | /api/auth/logout        |

### Users

| Method | Endpoint       |
| ------ | -------------- |
| POST   | /api/users     |
| GET    | /api/users     |
| GET    | /api/users/:id |
| PUT    | /api/users/:id |

### Projects

| Method | Endpoint          |
| ------ | ----------------- |
| POST   | /api/projects     |
| GET    | /api/projects     |
| GET    | /api/projects/:id |
| PUT    | /api/projects/:id |

### Tasks

| Method | Endpoint              |
| ------ | --------------------- |
| POST   | /api/tasks            |
| GET    | /api/tasks            |
| GET    | /api/tasks/:id        |
| PUT    | /api/tasks/:id        |
| PATCH  | /api/tasks/:id/status |

---

## Setup Instructions

### Clone Repository

```bash
git clone <repository-url>
cd team-task-tracker
```

### Configure Environment

Create a `.env` file using `.env.example`.

### Start Application

```bash
docker compose up --build
```

Application will be available at:

```text
http://localhost:3000
```

Health Check:

```text
GET /health
```

---

## Error Response Format

All APIs return a consistent error structure.

Example:

```json
{
  "status": 400,
  "code": "VALIDATION_ERROR",
  "message": "due_date must be a future date"
}
```

---

## Future Improvements

Given more time, the following improvements would be added:

* Unit and Integration Tests
* WebSocket/SSE Notifications
* Analytics Dashboard
* Audit Trail Enhancements
* API Rate Limiting
* OpenAPI / Swagger Documentation

---

## Author

Vishal Nimbarte
