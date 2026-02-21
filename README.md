# Photography Studio – MVP

Production-ready MVP for a photography studio website: public gallery, pricing packages, booking and contact forms, and an admin area with JWT authentication and CRUD for gallery, packages, and bookings.

## Stack

- **Frontend:** React (Vite), Tailwind CSS, React Router, Axios, Context API, JWT
- **Backend:** Node.js, Express, **MySQL (WAMP)**, mysql2, bcrypt, JWT, dotenv, CORS, UUID, MVC
- **Optional:** Docker Compose (MySQL + API)

---

## Run locally 

### 1. MySQL (WAMP)

- Start **WAMP** and ensure **MySQL** is running.
- Create a database named `photography_studio` (e.g. via phpMyAdmin).
- Import the schema from `backend/scripts/init-db.sql` (phpMyAdmin → Import).

### 2. Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

API runs at **  **. Health: `GET http://localhost:5000/api/packages` (should return JSON).

### 3. Create an admin user

The DB has no admin by default. From the `backend` folder, run once:

```bash
node scripts/seed-admin.js
```

Default credentials: **admin@studio.com** / **admin123**. Override with env: `ADMIN_EMAIL`, `ADMIN_PASSWORD`.

### 4. Frontend

```bash
cd frontend
cp .env.example .env

npm install
npm run dev
```

App runs at **http://localhost:5173**.

- **Public:** Home, Gallery, Packages, Booking, Contact  
- **Admin:** http://localhost:5173/admin/login (e.g. admin@studio.com / admin123 after seeding)

---

## Environment variables

| Where       | Variable       | Description |
|------------|----------------|-------------|
| backend    | PORT           | Server port (default 5000) |
| backend    | DB_HOST        | MySQL host (WAMP: localhost) |
| backend    | DB_PORT        | MySQL port (default 3306) |
| backend    | DB_USER        | MySQL user (WAMP default: root) |
| backend    | DB_PASSWORD    | MySQL password (WAMP default: empty) |
| backend    | DB_NAME        | MySQL database name |
| backend    | JWT_SECRET     | Secret for JWT (min 32 chars) |
| backend    | JWT_EXPIRES_IN | Token expiry (e.g. 7d) |
| backend    | FRONTEND_URL   | Allowed CORS origin (e.g. http://localhost:5173) |
| frontend   | VITE_API_URL   | API base URL (e.g. http://localhost:5000/api) |
| docker     | MYSQL_*        | DB user, password, database name |
| docker     | JWT_SECRET     | Same as backend (set in production) |

---

## Project layout

```
photography/
├── backend/           # Express API (MVC)
│   ├── src/
│   │   ├── config/    # db
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── utils/
│   │   └── app.js
│   ├── server.js
│   ├── scripts/
│   │   └── init-db.sql
│   └── .env.example
├── frontend/          # React (Vite) + Tailwind
│   ├── src/
│   │   ├── api/       # axios instance
│   │   ├── components/
│   │   ├── context/   # AuthContext
│   │   ├── hooks/
│   │   ├── pages/
│   │   └── routes/
│   └── .env.example
├── docker-compose.yml
├── .env.example
└── README.md
```

---

## API overview

| Method | Endpoint              | Auth  | Description        |
|--------|-----------------------|-------|--------------------|
| POST   | /api/auth/login       | No    | Login → JWT         |
| GET    | /api/gallery          | No    | List gallery        |
| POST   | /api/gallery          | Admin | Create photo        |
| PUT    | /api/gallery/:id      | Admin | Update photo        |
| DELETE | /api/gallery/:id      | Admin | Delete photo        |
| GET    | /api/packages         | No    | List packages       |
| POST   | /api/packages         | Admin | Create package      |
| PUT    | /api/packages/:id     | Admin | Update package      |
| DELETE | /api/packages/:id     | Admin | Delete package      |
| POST   | /api/bookings         | No    | Create booking      |
| GET    | /api/bookings         | Admin | List bookings       |
| PATCH  | /api/bookings/:id     | Admin | Update status       |
| POST   | /api/contact          | No    | Submit contact form |

Admin routes use header: `Authorization: Bearer <token>`.
