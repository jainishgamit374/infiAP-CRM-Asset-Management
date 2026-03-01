# infiAP Tech Solutions - CRM & Asset Management Software

## Project Overview
- **Project Name**: infiAP CRM & Asset Management System
- **Type**: Full-stack Web Application
- **Core Functionality**: Comprehensive CRM for lead/sales/client management and Asset Management for tracking company assets
- **Target Users**: Admin, Manager, Sales Team, IT Team, HR

---

## Technology Stack
- **Frontend**: React 18 + Vite + Tailwind CSS
- **Backend**: Node.js + Express.js
- **Database**: SQLite (with Sequelize ORM)
- **Authentication**: JWT-based with role-based access control
- **File Storage**: Local file system

---

## UI/UX Specification

### Color Palette
- **Primary**: `#1E3A5F` (Deep Navy Blue)
- **Secondary**: `#3B82F6` (Bright Blue)
- **Accent**: `#10B981` (Emerald Green)
- **Warning**: `#F59E0B` (Amber)
- **Danger**: `#EF4444` (Red)
- **Background**: `#F8FAFC` (Light Gray)
- **Card Background**: `#FFFFFF` (White)
- **Text Primary**: `#1E293B` (Dark Slate)
- **Text Secondary**: `#64748B` (Slate)

### Typography
- **Font Family**: 'Inter', system-ui, sans-serif
- **Headings**: Bold, sizes 24px/20px/18px/16px
- **Body**: Regular, 14px
- **Small**: 12px

### Layout Structure
- **Sidebar**: 260px fixed width, collapsible
- **Header**: 64px height with user profile
- **Content Area**: Fluid, max-width 1400px centered
- **Responsive Breakpoints**:
  - Mobile: < 768px
  - Tablet: 768px - 1024px
  - Desktop: > 1024px

### Components

#### Navigation Sidebar
- Logo at top
- Main navigation items with icons
- Active state: Primary color background with white text
- Hover state: Light blue background

#### Cards
- White background
- Border-radius: 12px
- Box-shadow: 0 1px 3px rgba(0,0,0,0.1)
- Padding: 24px

#### Buttons
- Primary: Navy blue background, white text
- Secondary: White background, blue border
- Border-radius: 8px
- Padding: 10px 20px

#### Tables
- Striped rows
- Hover effect on rows
- Sortable headers
- Pagination

#### Forms
- Input fields with labels
- Validation messages
- Select dropdowns
- Date pickers

---

## Functionality Specification

### 1. Authentication Module
- Login with email/password
- JWT token-based authentication
- Role-based access control (Admin, Manager, Sales, IT, HR)
- Session management
- Password hashing with bcrypt

### 2. User Management
- User CRUD operations
- Role assignment
- Activity logging (audit trails)
- User profile management

### 3. CRM Module

#### A. Lead Management
- Lead creation with full details
- Lead source tracking (Website, Referral, Social Media, Cold Calling)
- Lead status workflow (New → Contacted → Proposal Sent → Won/Lost)
- Lead assignment to sales persons
- Lead notes and history
- Lead search and filtering

#### B. Sales Process
- Sales pipeline stages management
- Quotation generation
- Follow-up reminders
- Email integration (SMTP)
- Sales cycle tracking

#### C. Client Management
- Client/Company database
- GST Number, Contract Value, Renewal Date
- Billing cycle management
- Contact persons management
- Document upload
- Contract expiry alerts

#### D. Reports
- Monthly Revenue Report
- Lead Conversion Rate
- Sales Performance
- Target vs Achievement
- Pipeline Overview
- Custom report generation
- Export to CSV/PDF

### 4. Asset Management Module

#### A. Asset Types
- Laptops, Desktops, Servers
- Software Licenses
- Networking Equipment
- Printers
- Custom asset types

#### B. Asset Information
- Asset ID (auto-generated)
- Serial Number, Brand/Model
- Vendor Name, Purchase Date, Cost
- Warranty Expiry, AMC Details
- Invoice upload
- Location tracking
- Employee assignment

#### C. Asset Operations
- Asset assignment to employees
- Asset transfer between employees
- Approval workflow for assignments
- Asset return tracking

#### D. Maintenance
- Repair history tracking
- Service cost tracking
- Maintenance reminders
- AMC expiry alerts

#### E. Reports
- Total Assets Report
- Warranty Expiry Report
- Depreciation Report
- Allocation Report
- Maintenance Cost Report

### 5. Data Management
- Import from Excel/CSV
- Export to CSV/PDF
- Database backup
- Data validation

---

## Database Schema

### Users Table
- id, name, email, password, role, created_at, updated_at

### Leads Table
- id, name, email, phone, company, source, status, assigned_to, budget, notes, created_at, updated_at

### Clients Table
- id, company_name, gst_number, contract_value, renewal_date, billing_cycle, created_at, updated_at

### Contacts Table
- id, client_id, name, email, phone, designation, created_at, updated_at

### Assets Table
- id, asset_type, asset_id, serial_number, brand_model, vendor_name, purchase_date, purchase_cost, warranty_expiry, amc_details, location, status, created_at, updated_at

### AssetAssignments Table
- id, asset_id, employee_id, assigned_date, return_date, status, approval_status, created_at, updated_at

### Maintenance Table
- id, asset_id, repair_date, description, cost, vendor, created_at, updated_at

### AuditLogs Table
- id, user_id, action, details, ip_address, created_at

---

## Acceptance Criteria

### Authentication
- [ ] User can login with valid credentials
- [ ] Invalid credentials show error message
- [ ] JWT token is stored securely
- [ ] Role-based menu items display correctly

### CRM - Leads
- [ ] Can create new lead with all required fields
- [ ] Can view lead list with filters
- [ ] Can update lead status
- [ ] Can assign lead to sales person
- [ ] Can add notes to leads

### CRM - Clients
- [ ] Can add new client with GST details
- [ ] Can manage contact persons
- [ ] Contract expiry alerts work
- [ ] Document upload functions

### Asset Management
- [ ] Can add new asset with all details
- [ ] Can assign asset to employee
- [ ] Can transfer asset between employees
- [ ] Repair history is tracked
- [ ] Warranty expiry reminders work

### Reports
- [ ] All standard reports generate correctly
- [ ] Export to CSV works
- [ ] Export to PDF works

### General
- [ ] Responsive design works on all devices
- [ ] Loading states display correctly
- [ ] Error messages are user-friendly
- [ ] Data imports from Excel work
