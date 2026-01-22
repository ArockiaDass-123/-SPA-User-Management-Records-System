# SPA User Management & Records System

This project is a Single Page Application (SPA) built with React, Node.js, and PostgreSQL. It features role-based access control, a simulated asynchronous data API, and an admin management interface.

## Step-by-Step Instructions to Run the Project

### 1. Database Setup
The project uses a PostgreSQL database. Ensure the `DATABASE_URL` environment variable is set in your Replit secrets or environment.
- The schema is managed via Drizzle ORM.
- Run `npm run db:push` to sync the database schema if you make changes.

### 2. Install Dependencies
Run the following command in the terminal to install all necessary packages:
```bash
npm install
```

### 3. Start the Application
The project uses a pre-configured workflow to start both the backend and frontend simultaneously.
- Click the **"Run"** button at the top of the interface.
- Alternatively, you can run `npm run dev` in the terminal.

### 4. Accessing the Application
Once the server is running:
- The app will be available at `http://0.0.0.0:5000`.
- You can view it in the **WebView** tab within Replit.

### 5. Login Credentials
The database is seeded with initial users for testing:
- **Admin User**: 
  - Username: `admin`
  - Password: `adminpassword`
- **General User**:
  - Username: `user`
  - Password: `userpassword`

## Key Features
- **Authentication**: Secure login using passport.js.
- **Role-Based Access**: The "Admin" panel is only visible and accessible to users with the Admin role.
- **Async Simulation**: On the Dashboard, you can fetch records with an artificial delay to test loading states.
- **Admin Management**: Admins can view a list of all registered users in the database.
