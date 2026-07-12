# Network Manager App

A private, single-admin app to manage your personal network contacts and
track your Daily Tasks / Vision Path / Growth Projects / Product Improvements.

**Stack:** Java (Spring Boot) + React + MySQL, secured with JWT.
Single role only: **ADMIN** — there is no other role, no public data, everything
is scoped to the logged-in admin's own account.

---

## 1. Features

- Signup / Login (JWT-based, passwords hashed with BCrypt)
- Manage Network contacts:
  - Name
  - Phone Number
  - Domain / Field
  - Helping Possibility (Low / Medium / High)
  - Full Create / Read / Update / Delete
- Manage a Task board across 4 categories:
  - Daily Task
  - Vision Path
  - Growth Project
  - Product Improvement
  - Each item has a status (Pending / In Progress / Completed), optional due date, and full CRUD
- Every contact/task is private to the admin who created it (owner-scoped queries)

---

## 2. Project Structure

```
network-manager-app/
├── backend/          # Spring Boot REST API (Java 17)
├── frontend/          # React app
├── database/          # Reference SQL schema
└── README.md
```

---

## 3. Prerequisites

- Java 17+
- Maven 3.8+ (or use the included wrapper if you add one)
- Node.js 18+ and npm
- MySQL 8+ running locally

---

## 4. Backend Setup

1. Create the database (Spring Boot will also auto-create it, but you can do it manually):
   ```sql
   CREATE DATABASE network_manager_db;
   ```
   Or just run `database/schema.sql` in your MySQL client.

2. Update DB credentials in `backend/src/main/resources/application.properties`:
   ```properties
   spring.datasource.username=root
   spring.datasource.password=root
   ```

3. (Recommended) Change the JWT secret in the same file before any real use:
   ```properties
   app.jwt.secret=YourOwnLongRandomSecretKeyHere
   ```

4. Run the backend:
   ```bash
   cd backend
   mvn spring-boot:run
   ```
   The API will start on **http://localhost:8080**.

   Tables (`admins`, `contacts`, `tasks`) are auto-created on first run via
   `spring.jpa.hibernate.ddl-auto=update`.

---

## 5. Frontend Setup

```bash
cd frontend
npm install
npm start
```

The app will open on **http://localhost:3000** and talk to the backend at
`http://localhost:8080/api` (configurable in `frontend/.env`).

---

## 6. Usage

1. Go to `http://localhost:3000` → redirects to `/login`.
2. Click **Sign up** to create your admin account (username, email, password).
3. You're automatically logged in and land on **My Network**.
4. Add / edit / delete contacts (Name, Phone, Domain, Helping Possibility).
5. Switch to **Tasks & Vision** to manage your Daily Tasks, Vision Path,
   Growth Projects, and Product Improvements — filter by category tabs,
   update status inline, edit or delete any item.
6. Logout clears your session token.

---

## 7. API Overview

All endpoints except `/api/auth/**` require a `Authorization: Bearer <token>` header.

| Method | Endpoint              | Description              |
|--------|-----------------------|---------------------------|
| POST   | /api/auth/signup      | Create admin account      |
| POST   | /api/auth/login       | Login, returns JWT        |
| GET    | /api/contacts         | List your contacts        |
| POST   | /api/contacts         | Create a contact          |
| PUT    | /api/contacts/{id}    | Update a contact          |
| DELETE | /api/contacts/{id}    | Delete a contact          |
| GET    | /api/tasks?category=  | List tasks (optional filter) |
| POST   | /api/tasks            | Create a task item        |
| PUT    | /api/tasks/{id}       | Update a task item        |
| DELETE | /api/tasks/{id}       | Delete a task item        |

`category` values: `DAILY_TASK`, `VISION_PATH`, `GROWTH_PROJECT`, `PRODUCT_IMPROVEMENT`
`helpingPossibility` values: `LOW`, `MEDIUM`, `HIGH`
`status` values: `PENDING`, `IN_PROGRESS`, `COMPLETED`

---

## 8. Security Notes

- Single role by design: every signup becomes `ROLE_ADMIN` — there's no
  role field exposed anywhere in the API to prevent privilege escalation.
- Contacts and tasks are always filtered/scoped by `owner_id` = the
  authenticated admin's id, both when reading and when writing — so one
  admin can never see or modify another admin's data.
- Passwords are hashed with BCrypt, never stored or returned in plain text.
- JWT tokens expire after 24h by default (`app.jwt.expirationMs`).

---

## 9. Building for Production

Backend:
```bash
cd backend
mvn clean package
java -jar target/network-manager-backend.jar
```

Frontend:
```bash
cd frontend
npm run build
# serve the build/ folder with any static host (nginx, etc.)
```
