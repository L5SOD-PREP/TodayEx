# SwiftWheels - Vehicle Reservation and Rental System

A full-stack web application for managing vehicle reservations and rentals. Built with React, Node.js, Express, and MySQL.



**Option A — Auto-seed (easier):**

Create the `vrs` database manually in MySQL:

```sql
CREATE DATABASE from the file in backend-project folder called vrs_database.sql
```

The server will create the tables and seed default users on first launch if the database exists.

### 3. Configure backend environment

```bash
cd backend-project
```

Copy or edit `.env` with your MySQL credentials:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=vrs
DB_PORT=3306
SESSION_SECRET=your_random_secret_key
PORT=5000
```

### 4. Install and start the backend

```bash
npm install
npm run dev        # Starts with nodemon (auto-restart on changes)
# or
npm start          # Production start
```

The server starts on `http://localhost:5000`. A successful startup shows:

```
Connected to MySQL database
VRS server running on port 5000
```

If the User table is empty, it auto-seeds two default users.

### 5. Install and start the frontend

Open a **new terminal**:

```bash
cd frontend-project
npm install
npm run dev
```

The frontend starts on `http://localhost:5173`. API requests to `/api/*` are automatically proxied to the backend by Vite.

## Default Credentials

| Role       | Username    | Password   |
|------------|-------------|------------|
| Admin      | `admin`     | `admin123` |
| Employee   | `employee1` | `admin123` |

## How to Use

### Login

Open `http://localhost:5173` in your browser. Enter your username and password, then click **Sign In**.

### Dashboard

The dashboard shows:
- **5 stat cards**: Total Customers, Total Vehicles, Available Vehicles, Reserved Vehicles, Active Rentals
- **Recent Reservations** table
- **Vehicle Status** summary
- **Quick Actions** buttons

### Customers

- **View** all customers in a searchable table
- **Add** a new customer (Full Name, National ID, Phone, Email)
- **Edit** an existing customer
- **Delete** a customer (with confirmation dialog)

### Vehicles

- **View** all vehicles with status badges
- **Search** by plate number, brand, or model
- **Add** a new vehicle (Plate Number, Brand, Model, Year, Type, Status)
- **Edit** an existing vehicle
- **Delete** a vehicle

### Reservations

Full reservation lifecycle:
- **Create** a reservation (select Customer, Vehicle, dates)
- **Approve** a pending reservation
- **Cancel** a reservation
- **Rent** — convert an approved reservation into an active rental (set rental fee)
- **Return** — complete a rental and mark the vehicle as Available
- **Delete** a reservation

### Reports

- **Customer Rental Report** — a combined table of customers, vehicles, and reservation/rental details
- **Search** across all columns
- **Print** — opens browser print dialog with a print-optimized layout
- **PDF** — exports the report as a PDF file using jsPDF
- **Excel** — exports as `.xlsx` using the xlsx library

### Users (Admin only)

- **View** all system users
- **Create** new users (Username, Password, Role)
- The **Create User** button only appears if you are logged in as an Admin
- Employees cannot access this page's create functionality (backend also enforces this)

## API Endpoints

All endpoints except login require authentication.

| Method | Endpoint                          | Auth     | Description                |
|--------|-----------------------------------|----------|----------------------------|
| POST   | `/api/auth/login`                 | Public   | Login                      |
| POST   | `/api/auth/logout`                | Auth     | Logout                     |
| GET    | `/api/customers`                  | Auth     | List customers             |
| GET    | `/api/customers/search?q=`        | Auth     | Search customers           |
| POST   | `/api/customers`                  | Auth     | Create customer            |
| PUT    | `/api/customers/:id`              | Auth     | Update customer            |
| DELETE | `/api/customers/:id`              | Auth     | Delete customer            |
| GET    | `/api/vehicles`                   | Auth     | List vehicles              |
| GET    | `/api/vehicles/search?q=`         | Auth     | Search vehicles            |
| POST   | `/api/vehicles`                   | Auth     | Create vehicle             |
| PUT    | `/api/vehicles/:id`               | Auth     | Update vehicle             |
| DELETE | `/api/vehicles/:id`               | Auth     | Delete vehicle             |
| GET    | `/api/reservations`               | Auth     | List reservations          |
| POST   | `/api/reservations`               | Auth     | Create reservation         |
| PUT    | `/api/reservations/:id/approve`   | Auth     | Approve reservation        |
| PUT    | `/api/reservations/:id/cancel`    | Auth     | Cancel reservation         |
| PUT    | `/api/reservations/:id/rent`      | Auth     | Start rental               |
| PUT    | `/api/reservations/:id/return`    | Auth     | Complete rental            |
| DELETE | `/api/reservations/:id`           | Auth     | Delete reservation         |
| GET    | `/api/reports/customer-rental-report` | Auth | Customer rental report   |
| GET    | `/api/users`                      | Auth     | List users                 |
| POST   | `/api/users`                      | Admin    | Create user                |

## Tech Stack

**Backend:**
- Node.js + Express
- express-session (session-based auth)
- MySQL2 (database driver)
- bcryptjs (password hashing)
- dotenv (environment config)
- nodemon (dev auto-restart)

**Frontend:**
- React 19 + Vite
- React Router DOM v7
- Tailwind CSS v3
- Axios (HTTP client)
- Lucide React (icons)
- jsPDF + jspdf-autotable (PDF export)
- xlsx (Excel export)
