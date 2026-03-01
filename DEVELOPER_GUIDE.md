# infiAP CRM & Asset Management System - Developer Guide

## Welcome, Developer!

This document provides comprehensive instructions for setting up and running the infiAP CRM & Asset Management System on your local device. Follow this guide step by step to get the project up and running.

---

## Table of Contents
1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Prerequisites](#prerequisites)
4. [Project Structure](#project-structure)
5. [Installation Steps](#installation-steps)
6. [Database Setup](#database-setup)
7. [Running the Application](#running-the-application)
8. [Default Users](#default-users)
9. [API Endpoints](#api-endpoints)
10. [Key Features](#key-features)
11. [Configuration](#configuration)
12. [Troubleshooting](#troubleshooting)
13. [Development Notes](#development-notes)

---

## Project Overview

**infiAP CRM & Asset Management System** is a comprehensive web application developed for infiAP Tech Solutions Private Limited. It combines two powerful modules:

### CRM Module
- Lead Management with sales pipeline tracking
- Client/Company management with GST details
- Contact person management
- Sales performance reports and analytics
- Monthly revenue tracking

### Asset Management Module
- Track laptops, desktops, servers, software licenses, networking equipment, printers
- Asset assignment to employees with approval workflow
- Maintenance tracking and repair history
- Warranty expiry and depreciation reports

---

## Technology Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool and development server
- **Tailwind CSS** - Styling framework
- **React Router** - Client-side routing
- **Axios** - HTTP client

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **Sequelize** - ORM for database operations
- **SQLite** - Local database (file-based)
- **JWT** - JSON Web Token for authentication
- **Bcrypt** - Password hashing

---

## Prerequisites

Before you begin, ensure your system meets the following requirements:

| Requirement | Version | Notes |
|-------------|---------|-------|
| Node.js | v14 or higher | Check with `node --version` |
| npm | v6 or higher | Comes with Node.js |
| Git | Any recent version | For cloning the repository |

### Checking Your Environment
Open your terminal/command prompt and run:

```
bash
node --version    # Should show v14 or higher
npm --version     # Should show v6 or higher
git --version     # Should show your Git version
```

---

## Project Structure

```
infiAP-CRM-Asset-Management/
├── backend/                          # Backend API server
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js          # Database configuration
│   │   ├── database/
│   │   │   └── init.js               # Database initialization
│   │   ├── middleware/
│   │   │   └── auth.js               # Authentication middleware
│   │   ├── models/                  # Sequelize models
│   │   │   ├── Asset.js
│   │   │   ├── AssetAssignment.js
│   │   │   ├── AuditLog.js
│   │   │   ├── Client.js
│   │   │   ├── Contact.js
│   │   │   ├── Lead.js
│   │   │   ├── Maintenance.js
│   │   │   ├── User.js
│   │   │   └── index.js
│   │   ├── routes/                  # API route handlers
│   │   │   ├── assets.js
│   │   │   ├── auth.js
│   │   │   ├── clients.js
│   │   │   ├── dashboard.js
│   │   │   ├── leads.js
│   │   │   ├── reports.js
│   │   │   └── users.js
│   │   └── index.js                  # Main entry point
│   ├── database/
│   │   └── infiap.sqlite            # SQLite database file
│   ├── package.json
│   ├── seed-data.js                 # Seed data for initialization
│   └── test-data.js                 # Test data
│
├── frontend/                         # React frontend application
│   ├── src/
│   │   ├── api/
│   │   │   └── index.js             # API service
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── Layout.jsx
│   │   │   └── Sidebar.jsx
│   │   ├── pages/
│   │   │   ├── Assets.jsx
│   │   │   ├── Clients.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Leads.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Reports.jsx
│   │   │   └── Users.jsx
│   │   ├── App.jsx                  # Main app component
│   │   ├── main.jsx                 # React entry point
│   │   └── index.css                # Global styles
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
├── README.md                        # Project documentation
├── SPEC.md                          # Detailed specifications
└── TESTING_GUIDE.md                 # Testing guidelines
```

---

## Installation Steps

### Step 1: Clone the Repository

If you haven't already, clone the repository to your local machine:

```
bash
git clone <repository-url>
cd infiAP-CRM-Asset-Management
```

### Step 2: Install Backend Dependencies

Navigate to the backend directory and install dependencies:

```
bash
cd backend
npm install
```

This will install all the required Node.js packages for the backend:
- express
- sequelize
- sqlite3
- jsonwebtoken
- bcryptjs
- cors
- dotenv
- nodemon (dev dependency)

### Step 3: Install Frontend Dependencies

Navigate to the frontend directory and install dependencies:

```
bash
cd ../frontend
npm install
```

This will install all the required packages for the React frontend:
- react
- react-dom
- react-router-dom
- axios
- tailwindcss
- postcss
- autoprefixer
- vite
- @vitejs/plugin-react

---

## Database Setup

### Step 1: Initialize the Database

After installing dependencies, you need to initialize the SQLite database and create tables:

```
bash
cd backend
npm run init
```

This command will:
1. Create the SQLite database file (`backend/database/infiap.sqlite`)
2. Create all required tables (Users, Leads, Clients, Contacts, Assets, AssetAssignments, Maintenance, AuditLogs)
3. Seed default user accounts

### Step 2: Verify Database Creation

After running the init command, you should see:
- A new file: `backend/database/infiap.sqlite`

If the database file is created successfully, you're ready to proceed!

---

## Running the Application

You need to run both the backend and frontend servers simultaneously. Open two separate terminal windows.

### Terminal 1: Start the Backend Server

```
bash
cd backend
npm start
```

Expected output:
```
Server running on http://localhost:5000
Database connected successfully!
```

The backend API will be available at: **http://localhost:5000**

### Terminal 2: Start the Frontend Development Server

```
bash
cd frontend
npm run dev
```

Expected output:
```
  VITE v4.x.x  ready in xxx ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: http://192.168.x.x:3000/
```

The frontend application will be available at: **http://localhost:3000**

### Step 3: Access the Application

Open your web browser and navigate to:
```
http://localhost:3000
```

You should see the login page. Use the default credentials below to log in.

---

## Default Users

After database initialization, the following default users are created:

| Role | Email | Password | Description |
|------|-------|----------|-------------|
| Admin | admin@infiap.com | admin123 | Full access to all features |
| Manager | manager@infiap.com | manager123 | Manage team and view reports |
| Sales | sales@infiap.com | sales123 | Manage leads and clients |
| IT | it@infiap.com | it123 | Manage assets and maintenance |
| HR | hr@infiap.com | hr123 | Manage user profiles |

### Important Security Notes:
- ⚠️ **Change these passwords in production!**
- These are default credentials for development/testing only
- In production, ensure proper password policies are implemented

---

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | User login |
| POST | `/api/auth/register` | Register new user |
| GET | `/api/auth/me` | Get current user |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | Get all users |
| POST | `/api/users` | Create user (Admin only) |
| PUT | `/api/users/:id` | Update user |
| DELETE | `/api/users/:id` | Delete user |

### Leads
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/leads` | Get all leads |
| POST | `/api/leads` | Create lead |
| PUT | `/api/leads/:id` | Update lead |
| DELETE | `/api/leads/:id` | Delete lead |

### Clients
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/clients` | Get all clients |
| POST | `/api/clients` | Create client |
| PUT | `/api/clients/:id` | Update client |
| DELETE | `/api/clients/:id` | Delete client |

### Assets
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/assets` | Get all assets |
| POST | `/api/assets` | Create asset |
| PUT | `/api/assets/:id` | Update asset |
| DELETE | `/api/assets/:id` | Delete asset |
| POST | `/api/assets/:id/assign` | Assign asset to employee |
| POST | `/api/assets/:id/return` | Return asset |

### Reports
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/reports/lead-conversion` | Lead conversion report |
| GET | `/api/reports/sales-performance` | Sales performance report |
| GET | `/api/reports/monthly-revenue` | Monthly revenue report |
| GET | `/api/reports/assets` | Asset report |
| GET | `/api/reports/pipeline` | Pipeline overview |

### Dashboard
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dashboard/overview` | Dashboard overview |
| GET | `/api/dashboard/crm-summary` | CRM summary |
| GET | `/api/dashboard/asset-summary` | Asset summary |

---

## Key Features

### CRM Module Features

#### Lead Management
- Create leads with full details (name, email, phone, company, source)
- Track lead sources: Website, Referral, Social Media, Cold Calling
- Manage sales pipeline stages: New → Contacted → Proposal Sent → Negotiation → Won/Lost
- Assign leads to sales persons
- Add notes and track lead history
- Search and filter leads

#### Client Management
- Manage client/company database
- Store GST Number, Contract Value, Renewal Date
- Manage billing cycles
- Contact person management
- Document upload capability
- Contract expiry alerts

#### Reports & Analytics
- Monthly revenue reports
- Lead conversion rate analysis
- Sales performance tracking
- Target vs achievement comparison
- Pipeline overview
- Export to CSV functionality

### Asset Management Features

#### Asset Types Supported
- Laptops
- Desktops
- Servers
- Software Licenses
- Networking Equipment
- Printers
- Custom asset types

#### Asset Information Tracked
- Auto-generated Asset ID
- Serial Number
- Brand/Model
- Vendor Name
- Purchase Date and Cost
- Warranty Expiry Date
- AMC (Annual Maintenance Contract) Details
- Location
- Current Status

#### Asset Operations
- Assign assets to employees
- Transfer assets between employees
- Approval workflow for assignments
- Track asset returns

#### Maintenance Tracking
- Record repair history
- Track service costs
- Maintenance reminders
- AMC expiry alerts

#### Asset Reports
- Total assets inventory
- Warranty expiry report
- Depreciation report
- Allocation report
- Maintenance cost report

---

## Configuration

### Backend Configuration

The backend uses default configurations. For production, you can create a `.env` file in the backend directory:

```
env
# Backend Environment Variables
PORT=5000
NODE_ENV=development
JWT_SECRET=your-secret-key-here
JWT_EXPIRE=7d

# Database
DB_NAME=infiap
DB_USER=root
DB_PASS=
DB_HOST=localhost
```

### Frontend Configuration

The frontend is pre-configured to connect to `http://localhost:5000`. If your backend runs on a different port, update the API base URL in:

**File:** `frontend/src/api/index.js`

```
javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

### Tailwind CSS Configuration

Tailwind is configured in `frontend/tailwind.config.js` with the project's color palette:

```
javascript
colors: {
  primary: '#1E3A5F',    // Deep Navy Blue
  secondary: '#3B82F6',  // Bright Blue
  accent: '#10B981',     // Emerald Green
  warning: '#F59E0B',   // Amber
  danger: '#EF4444',     // Red
}
```

---

## Troubleshooting

### Common Issues and Solutions

#### Issue: Backend server won't start
**Possible Causes:**
- Port 5000 is already in use
- Node.js version is too old

**Solutions:**
```
bash
# Check if port 5000 is in use
netstat -ano | findstr :5000

# Kill the process using the port
taskkill /PID <process-id> /F

# Or use a different port
PORT=5001 npm start
```

#### Issue: Database connection error
**Possible Causes:**
- Database file doesn't exist
- SQLite not properly installed

**Solutions:**
```
bash
# Reinitialize the database
cd backend
npm run init
```

#### Issue: Frontend shows "Network Error"
**Possible Causes:**
- Backend server not running
- CORS issues
- Wrong API URL

**Solutions:**
1. Ensure backend is running on port 5000
2. Check browser console for CORS errors
3. Verify API URL in `frontend/src/api/index.js`

#### Issue: Login not working
**Possible Causes:**
- Wrong credentials
- Database not initialized
- JWT token expired

**Solutions:**
1. Use default credentials from the table above
2. Reinitialize database: `cd backend && npm run init`
3. Clear browser localStorage and try again

#### Issue: React app not loading
**Possible Causes:**
- Dependencies not installed
- Vite configuration issues

**Solutions:**
```
bash
# Clean install
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### Getting Help

If you encounter any other issues:
1. Check the browser console for error messages
2. Check the terminal for backend server logs
3. Refer to the TESTING_GUIDE.md for more debugging tips

---

## Development Notes

### Running in Development Mode

#### Hot Reload
- Backend: Uses nodemon for automatic server restart on file changes
- Frontend: Vite provides hot module replacement (HMR)

#### Code Structure
- Follow the existing pattern in each module
- Use meaningful variable and function names
- Add comments for complex logic

### Adding New Features

#### Backend
1. Create/update models in `backend/src/models/`
2. Add routes in `backend/src/routes/`
3. Register routes in `backend/src/index.js`

#### Frontend
1. Create components in `frontend/src/components/`
2. Add pages in `frontend/src/pages/`
3. Add routes in `frontend/src/App.jsx`

### Database Migrations

For future database changes:
1. Backup the existing database file
2. Modify the models in `backend/src/models/`
3. Reinitialize: `npm run init` (⚠️ This will reset data!)

### Building for Production

#### Backend
```
bash
cd backend
# Set NODE_ENV=production for production
```

#### Frontend
```
bash
cd frontend
npm run build
```
This creates an optimized build in the `dist` folder.

---

## Project Summary

### What We Built

We created a comprehensive **CRM and Asset Management System** for infiAP Tech Solutions Private Limited with:

✅ **Authentication System**
- JWT-based login with role-based access control
- 5 user roles: Admin, Manager, Sales, IT, HR

✅ **CRM Module**
- Lead management with sales pipeline
- Client management with GST/billing
- Contact person management
- Reports and analytics

✅ **Asset Management Module**
- Asset inventory tracking
- Employee assignment system
- Maintenance tracking
- Warranty and AMC management

✅ **Modern UI**
- Responsive design with Tailwind CSS
- Clean, professional interface
- Dashboard with overview statistics

### Tech Highlights
- Full-stack JavaScript (React + Node.js)
- SQLite database with Sequelize ORM
- RESTful API architecture
- Role-based security

---

## Quick Reference Card

```
bash
# Install everything
cd backend && npm install
cd ../frontend && npm install

# Initialize database
cd backend && npm run init

# Run backend (Terminal 1)
cd backend && npm start

# Run frontend (Terminal 2)
cd frontend && npm run dev

# Access at: http://localhost:3000
# Login: admin@infiap.com / admin123
```

---

## License

Copyright © 2026 infiAP Tech Solutions Private Limited. All rights reserved.

---

**Happy Coding! 🚀**

If you have any questions or need further assistance, don't hesitate to reach out to the development team.
