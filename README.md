# Smart Expense Tracker

A complete, modern, full-stack (MERN) Expense Tracker application with a premium glassmorphic UI, JWT authentication, and deep-dive analytics.

## Features
- **User Authentication**: Register, Login, Logout with secure JWT tokens and Bcrypt hashing.
- **Transaction Management**: Add, view, filter, and delete income and expenses.
- **Analytics Dashboard**: View total balance, income, expense, and recent transactions.
- **Beautiful Charts**: Categorical pie charts and monthly trend charts using Recharts.
- **Budget Insights**: Smart messages based on current spending.
- **Modern UI**: Tailored with Tailwind CSS using glassmorphism effects, responsive layout, and beautiful empty states.

## Tech Stack
- MongoDB & Mongoose
- Express.js
- React.js (Vite)
- Node.js
- Tailwind CSS
- Recharts

## Setup Instructions

### 1. Backend Setup
1. Open a terminal and navigate to the `server` directory: `cd server`
2. Install dependencies: `npm install`
3. Create a `.env` file in the `server` directory and add the following:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/expense-tracker
   JWT_SECRET=supersecretkey_change_in_production
   ```
4. Start the backend server: `npm run dev` (or `npm start`)

*(Make sure you have MongoDB running locally or replace the MONGO_URI with a MongoDB Atlas string)*

### 2. Frontend Setup
1. Open a new terminal and navigate to the `client` directory: `cd client`
2. Install dependencies: `npm install`
3. Start the Vite development server: `npm run dev`

The application should now be running at `http://localhost:5173`.

## Architecture Details
- The backend follows the standard MVC pattern (`controllers/`, `models/`, `routes/`).
- The frontend utilizes Context API (`AuthContext`, `TransactionContext`) for state management and an Axios interceptor to securely pass JWT tokens with every request.
