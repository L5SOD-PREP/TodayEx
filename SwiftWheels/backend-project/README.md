# Vehicle Reservation System (VRS) - Backend

## Default Credentials

### Admin
- **Username:** `admin`
- **Password:** `admin123`

### Employee
- **Username:** `employee1`
- **Password:** `admin123`

## Setup

1. Import `sql/vrs_database.sql` into MySQL to create the database and tables.
2. Copy `.env` and configure your MySQL credentials.
3. Run `npm install`.
4. Run `npm start` — the server will auto-seed default users on first launch.

The server runs on `http://localhost:5000`.

## User Management

Only users with the **Admin** role can create new users via `POST /api/users`.
- `GET /api/users` — list all users (requires authentication)
- `POST /api/users` — create a user (requires **Admin** role; body: `{ Username, Password, Role }`)

Navigate to **Users** in the sidebar to manage users from the dashboard. Only admins see the "Create User" button.
