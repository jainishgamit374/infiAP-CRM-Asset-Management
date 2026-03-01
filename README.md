# infiAP CRM & Asset Management System

A comprehensive CRM and Asset Management solution for infiAP Tech Solutions Private Limited.

## Features

### CRM Module
- **Lead Management**: Create, track, and manage leads from various sources (Website, Referral, Social Media, Cold Calling)
- **Sales Pipeline**: Track leads through different stages (New, Contacted, Proposal Sent, Negotiation, Won, Lost)
- **Client Management**: Manage client information, contracts, GST details, billing cycles
- **Reports & Analytics**: Monthly revenue, lead conversion rate, sales performance, target vs achievement

### Asset Management Module
- **Asset Tracking**: Track laptops, desktops, servers, software licenses, networking equipment, printers
- **Asset Assignment**: Assign assets to employees with approval workflow
- **Maintenance Tracking**: Record repair history, service costs, maintenance reminders
- **Asset Reports**: Warranty expiry, depreciation, allocation reports

### User Management
- Role-based access control (Admin, Manager, Sales, IT, HR)
- Activity logging and audit trails

## Tech Stack

- **Frontend**: React 18 + Vite + Tailwind CSS
- **Backend**: Node.js + Express.js
- **Database**: SQLite with Sequelize ORM
- **Authentication**: JWT-based with bcrypt password hashing

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**

2. **Install Backend Dependencies**
   
```
bash
   cd backend
   npm install
   
```

3. **Install Frontend Dependencies**
   
```
bash
   cd frontend
   npm install
   
```

### Database Setup

Initialize the database with default users:
```
bash
cd backend
npm run init
```

This will create the database tables and seed default users:
- **Admin**: admin@infiap.com / admin123
- **Manager**: manager@infiap.com / manager123
- **Sales**: sales@infiap.com / sales123
- **IT**: it@infiap.com / it123
- **HR**: hr@infiap.com / hr123

### Running the Application

1. **Start the Backend Server**
   
```
bash
   cd backend
   npm start
   
```
   Server will run on http://localhost:5000

2. **Start the Frontend Development Server**
   
```
bash
   cd frontend
   npm run dev
   
```
   Application will open on http://localhost:3000

## Project Structure

```
infiAP-CRM-Asset-Management/
├── backend/
│   ├── src/
│   │   ├── config/         # Database configuration
│   │   ├── database/        # Database initialization
│   │   ├── middleware/      # Auth middleware
│   │   ├── models/          # Sequelize models
│   │   ├── routes/          # API routes
│   │   └── index.js         # Main entry point
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── api/             # API service
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── App.jsx         # Main app component
│   │   ├── main.jsx        # React entry point
│   │   └── index.css       # Global styles
│   └── package.json
├── SPEC.md                  # Project specification
└── README.md               # This file
```

## API Endpoints

### Authentication
- POST `/api/auth/login` - User login
- POST `/api/auth/register` - Register new user
- GET `/api/auth/me` - Get current user

### Users
- GET `/api/users` - Get all users
- POST `/api/users` - Create user (Admin)
- PUT `/api/users/:id` - Update user
- DELETE `/api/users/:id` - Delete user

### Leads
- GET `/api/leads` - Get all leads
- POST `/api/leads` - Create lead
- PUT `/api/leads/:id` - Update lead
- DELETE `/api/leads/:id` - Delete lead

### Clients
- GET `/api/clients` - Get all clients
- POST `/api/clients` - Create client
- PUT `/api/clients/:id` - Update client
- DELETE `/api/clients/:id` - Delete client

### Assets
- GET `/api/assets` - Get all assets
- POST `/api/assets` - Create asset
- PUT `/api/assets/:id` - Update asset
- DELETE `/api/assets/:id` - Delete asset
- POST `/api/assets/:id/assign` - Assign asset to employee
- POST `/api/assets/:id/return` - Return asset

### Reports
- GET `/api/reports/lead-conversion` - Lead conversion report
- GET `/api/reports/sales-performance` - Sales performance report
- GET `/api/reports/monthly-revenue` - Monthly revenue report
- GET `/api/reports/assets` - Asset report
- GET `/api/reports/pipeline` - Pipeline overview

### Dashboard
- GET `/api/dashboard/overview` - Dashboard overview
- GET `/api/dashboard/crm-summary` - CRM summary
- GET `/api/dashboard/asset-summary` - Asset summary

## License

Copyright © 2026 infiAP Tech Solutions Private Limited. All rights reserved.
