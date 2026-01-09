# KhelKud Admin Dashboard

A comprehensive full-stack admin dashboard designed for efficient supply chain management, product tracking, and vendor oversight.

## 🚀 Features

- **Dashboard Overview**: Real-time analytics and statistics.
- **Product Management**: Complete CRUD operations for products with inventory tracking.
- **Vendor Management**: Monitor and manage supplier relationships.
- **Supply Chain Analytics**: Interactive charts and data visualization using Recharts.
- **Data Operations**: Bulk export and import functionality for Excel data.
- **Modern UI**: Sleek, responsive design built with Tailwind CSS and Radix UI components.

## 🛠️ Tech Stack

### Frontend
- **Framework**: React.js (Vite)
- **State Management**: Redux Toolkit
- **Styling**: Tailwind CSS
- **Forms**: React Hook Form with Zod validation
- **API Client**: Axios

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **ORM**: Sequelize
- **Development**: Nodemon

---

## 🏗️ Project Structure

```text
KhelKud_Admin_Dashboard/
├── Assessment/             # Frontend Application (React + Vite)
├── supply-chain-backend/   # Backend API (Express + Sequelize)
└── README.md
```

---

## 🚦 Getting Started


### 1. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd supply-chain-backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Environment Variables:
   Create a `.env` file in the `supply-chain-backend` directory and add your PostgreSQL credentials:
   ```env
   DB_NAME=supply_chain_db
   DB_USER=your_username
   DB_PASSWORD=your_password
   DB_HOST=localhost
   DB_PORT=5432
   PORT=7777
   ```

4. Database Initialization:
   Ensure PostgreSQL is running and create the database named `supply_chain_db`.

5. Start the backend server:
   ```bash
   npm run dev
   ```
   The backend will start on `http://localhost:7777`.

### 2. Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd Assessment
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure Environment Variables:
   Create a `.env` file in the `Assessment` directory:
   ```env
   VITE_API_BASE_URL=http://localhost:7777/api
   ```

4. Start the frontend application:
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:3000`.

---

## 📊 Scripts

### Backend
- `npm run dev`: Starts the server with Nodemon for development.

### Frontend
- `npm run dev`: Starts the Vite development server.
- `npm run build`: Builds the application for production.

---



