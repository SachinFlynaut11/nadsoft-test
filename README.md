# Nadsoft Test Project

This is a full-stack web application with a React (Vite) frontend and a Node.js (Express + PostgreSQL) backend.

## Prerequisites
- **Node.js** (v16+ recommended)
- **PostgreSQL** installed and running on your local machine

---

## 1. Database Setup

1. Open your PostgreSQL terminal (psql) or a database management tool (like pgAdmin or DBeaver).
2. Create a new database named `nadsoft_test`:
   ```sql
   CREATE DATABASE nadsoft_test;
   ```
3. Connect to the `nadsoft_test` database and execute the SQL script located in `backend/database.sql` to create the required tables:
   ```sql
   CREATE TABLE students (
     id SERIAL PRIMARY KEY,
     name VARCHAR(100),
     email VARCHAR(100),
     age INT
   );

   CREATE TABLE marks (
     id SERIAL PRIMARY KEY,
     student_id INT REFERENCES students(id) ON DELETE CASCADE,
     subject VARCHAR(50),
     marks INT
   );
   ```

---

## 2. Backend Setup

1. Open a terminal and navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file inside the `backend` folder (if it doesn't already exist) and configure your database credentials. For example:
   ```env
   DB_USER=postgres
   DB_HOST=localhost
   DB_NAME=nadsoft_test
   DB_PASSWORD=your_postgres_password
   DB_PORT=5432
   ```*(Change `your_postgres_password` to your actual database password).*

4. Start the backend development server:
   ```bash
   npm run dev
   ```
   *The backend should now run on `http://localhost:5000` (by default).*

---

## 3. Frontend Setup

1. Open a new, separate terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Start the frontend development server:
   ```bash
   npm run dev
   ```
   *The frontend should now run on `http://localhost:5173` (Vite's default).*

You are now ready to develop!
