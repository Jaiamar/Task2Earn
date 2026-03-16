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

## How to Run the Project (Daily Workflow)

To work on this project locally, you need to start **both** the backend and the frontend servers.

1. **Start the Backend:**
   Open a terminal, navigate to the `backend` folder, and run the server.
   ```bash
   cd backend
   node server.js
   ```
   *(Keep this terminal open and running)*

2. **Start the Frontend:**
   Open a **second, separate terminal** in the main project folder (`TASK2EARNN`), and start Vite.
   ```bash
   npm run dev
   ```
   *(Keep this terminal open and running)*

3. Open your browser and go to the link provided by Vite (usually `http://localhost:8080`).

## How to Push to GitHub

When you make changes to your code and want to save them to your GitHub repository, follow these standard Git commands from the root of your project:

1. **Check the status of your changed files:**
   ```bash
   git status
   ```

2. **Add all your changed files to the staging area:**
   ```bash
   git add .
   ```

3. **Commit your changes with a descriptive message:**
   ```bash
   git commit -m "Description of what I changed"
   ```

4. **Push your committed changes to the main branch on GitHub:**
   ```bash
   git push origin main
   ```


## Technologies Used

- **Frontend**: React, Vite, Tailwind CSS, shadcn-ui, TypeScript, React Router
- **Backend**: Node.js, Express, `pg` (node-postgres), CORS
- **Database**: PostgreSQL
