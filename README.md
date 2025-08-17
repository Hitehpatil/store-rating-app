Full-Stack Store Rating Web Application
This is a complete full-stack web application that allows users to register, log in, and submit ratings for various stores. The application features a role-based access control system with three distinct user types: System Administrator, Normal User, and Store Owner, each with a unique set of functionalities and a dedicated dashboard.

✨ Core Features
👤 Normal User
Sign Up & Login: Secure registration and authentication.

Store Discovery: View a list of all registered stores.

Search & Filter: Find stores by name and address.

Rating System: Submit and update ratings (1-5 stars) for any store.

Personalized View: See your own submitted rating alongside the store's overall average.

Password Management: Update your password after logging in.

🏪 Store Owner
Secure Login: Access a dedicated dashboard.

Performance Dashboard: View your store's average rating at a glance.

Customer Insights: See a list of all users who have submitted ratings for your store.

Store Management: Edit your store's details (name, email, address).

Password Management: Update your account password.

👨‍💼 System Administrator
Central Dashboard: View key platform statistics (total users, total stores).

User Management: Create new users and assign roles (Admin, User, or Owner) through a built-in form.

Store Management: Create new stores and assign them to store owners.

Comprehensive Lists: View and filter lists of all users and stores on the platform.

Role-Based Control: Full administrative control over the application's core data.

🛠️ Tech Stack
Backend: Express.js

Frontend: React.js

Database: MySQL

Authentication: JSON Web Tokens (JWT)

Password Hashing: bcrypt.js

🚀 Getting Started
Follow these instructions to get the project running on your local machine.

Prerequisites
Node.js (v14 or later)

npm

A running MySQL server

1. Database Setup
Connect to your MySQL server.

Create a new database: CREATE DATABASE store_rating_db;

Run the complete SQL schema script located at backend/database_schema.sql (you'll need to create this file and paste the schema I provided earlier) to create the users, stores, and ratings tables.

2. Backend Setup
# Navigate to the backend directory
cd backend

# Install dependencies
npm install

# Create a .env file in the /backend directory and add the following:
PORT=5000
DB_HOST=localhost
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=store_rating_db
JWT_SECRET=your_super_secret_jwt_key

# Start the backend server
npm start

The backend will be running at http://localhost:5000.

3. Frontend Setup
# Open a new terminal and navigate to the frontend directory
cd frontend

# Install dependencies
npm install

# Start the frontend development server
npm start

The frontend will be running at http://localhost:3000 and will open automatically in your browser.

🔑 Demo Credentials
After setting up the project, you can use these credentials to test the different roles.

System Administrator:

Email: master.admin@example.com

Password: Master@1234

Store Owner:

Email: new.owner@example.com

Password: Owner@456

Normal User:

Email: new.user@example.com

Password: NewPass@987
