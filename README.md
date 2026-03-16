# Task2Earn

Task2Earn is a comprehensive platform connecting job seekers with job providers. It is built using a modern full-stack architecture with a React frontend and a Node.js/Express backend connected to a PostgreSQL database.

## Project Structure

- **Frontend**: A React application set up with Vite, Tailwind CSS, shadcn-ui, and TypeScript.
- **Backend**: A Node.js and Express REST API backend setup capable of querying a PostgreSQL database.
- **Database**: The PostgreSQL schema includes `users`, `jobs`, `job_categories`, and `job_requests` tables (see `init.sql`).

## Prerequisites

- Node.js & npm installed
- PostgreSQL installed and running locally
- Git

## Getting Started

### 1. Database Setup

1. Open your PostgreSQL command line tool or pgAdmin.
2. Create a database named `my_app_db`.
3. Run the SQL script found in `init.sql` to generate the required tables, keys, and triggers.

### 2. Backend Setup

1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```
2. Install the backend dependencies:
   ```bash
   npm install
   ```
3. Update the `.env` file in the `backend` directory with your local database credentials:
   ```env
   DB_USER=postgres
   DB_HOST=localhost
   DB_NAME=my_app_db
   DB_PASSWORD=your_password
   DB_PORT=5432
   PORT=5000
   ```
4. Start the backend server:
   ```bash
   node server.js
   ```

### 3. Frontend Setup

1. Open a new terminal and navigate to the project root directory.
2. Install the frontend dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development frontend server:
   ```bash
   npm run dev
   ```

## Technologies Used

- **Frontend**: React, Vite, Tailwind CSS, shadcn-ui, TypeScript, React Router
- **Backend**: Node.js, Express, `pg` (node-postgres), CORS
- **Database**: PostgreSQL
