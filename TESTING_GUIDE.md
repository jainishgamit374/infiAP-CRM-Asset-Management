# infiAP CRM & Asset Management - Manual Testing Guide

## Prerequisites
- Node.js installed
- Backend server running on port 5001
- Frontend running on port 5173 (or 3000)

## Starting the Application

### 1. Start Backend
```
bash
cd backend
npm start
```
Backend will run on: http://localhost:5001

### 2. Start Frontend
```bash
cd frontend
npm run dev
```
Frontend will run on: http://localhost:5173 or http://localhost:3000

---

## Testing the Application

### Phase 1: Authentication Testing

#### 1.1 Login Test
**URL:** `POST http://localhost:5001/api/auth/login`
**Body:**
```
json
{
  "email": "admin@infiap.com",
  "password": "admin123"
}
```
**Expected Response:**
```
json
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": 1,
    "name": "Admin User",
    "email": "admin@infiap.com",
    "role": "admin"
  }
}
```

#### 1.2 Register New User (Admin Only)
**URL:** `POST http://localhost:5001/api/auth/register`
**Headers:** `Authorization: Bearer <token>`
**Body:**
```
json
{
  "name": "New User",
  "email": "newuser@infiap.com",
  "password": "password123",
  "role": "sales",
  "phone": "1234567890",
  "department": "Sales"
}
```

#### 1.3 Get Current User
**URL:** `GET http://localhost:5001/api/auth/me`
**Headers:** `Authorization: Bearer <token>`

#### 1.4 Change Password
**URL:** `POST http://localhost:5001/api/auth/change-password`
**Headers:** `Authorization: Bearer <token>`
**Body:**
```
json
{
  "currentPassword": "admin123",
  "newPassword": "newpassword123"
}
```

---

### Phase 2: User Management Testing

#### 2.1 Get All Users
**URL:** `GET http://localhost:5001/api/users`
**Headers:** `Authorization: Bearer <token>`

#### 2.2 Create User
**URL:** `POST http://localhost:5001/api/users`
**Headers:** `Authorization: Bearer <token>`
**Body:**
```
json
{
  "name": "John Doe",
  "email": "john@infiap.com",
  "password": "password123",
  "role": "sales",
  "phone": "9876543210",
  "department": "Sales"
}
```

#### 2.3 Update User
**URL:** `PUT http://localhost:5001/api/users/:id`
**Headers:** `Authorization: Bearer <token>`
**Body:**
```
json
{
  "name": "John Updated",
  "phone": "1112223333",
  "department": "Marketing"
}
```

#### 2.4 Delete User
**URL:** `DELETE http://localhost:5001/api/users/:id`
**Headers:** `Authorization: Bearer <token>`

---

### Phase 3: Lead Management Testing

#### 3.1 Get All Leads
**URL:** `GET http://localhost:5001/api/leads`
**Headers:** `Authorization: Bearer <token>`

#### 3.2 Create Lead
**URL:** `POST http://localhost:5001/api/leads`
**Headers:** `Authorization: Bearer <token>`
**Body:**
```
json
{
  "name": "Potential Client",
  "company": "ABC Corp",
  "email": "client@abccorp.com",
  "phone": "5551234567",
  "value": 50000,
  "status": "new",
  "source": "Website",
  "assignedTo": 1,
  "notes": "Interested in our services"
}
```

#### 3.3 Update Lead
**URL:** `PUT http://localhost:5001/api/leads/:id`
**Headers:** `Authorization: Bearer <token>`
**Body:**
```
json
{
  "status": "contacted",
  "value": 75000,
  "notes": "Follow up next week"
}
```

#### 3.4 Delete Lead
**URL:** `DELETE http://localhost:5001/api/leads/:id`
**Headers:** `Authorization: Bearer <token>`

#### 3.5 Lead Statistics
**URL:** `GET http://localhost:5001/api/leads/statistics`
**Headers:** `Authorization: Bearer <token>`

---

### Phase 4: Client Management Testing

#### 4.1 Get All Clients
**URL:** `GET http://localhost:5001/api/clients`
**Headers:** `Authorization: Bearer <token>`

#### 4.2 Create Client
**URL:** `POST http://localhost:5001/api/clients`
**Headers:** `Authorization: Bearer <token>`
**Body:**
```
json
{
  "name": "Tech Solutions Inc",
  "contactPerson": "John Smith",
  "email": "john@techsolutions.com",
  "phone": "5559876543",
  "address": "123 Tech Street, Silicon Valley",
  "status": "active",
  "contractValue": 100000,
  "contractStartDate": "2024-01-01",
  "contractEndDate": "2024-12-31"
}
```

#### 4.3 Update Client
**URL:** `PUT http://localhost:5001/api/clients/:id`
**Headers:** `Authorization: Bearer <token>`
**Body:**
```
json
{
  "status": "active",
  "contractValue": 150000
}
```

#### 4.4 Delete Client
**URL:** `DELETE http://localhost:5001/api/clients/:id`
**Headers:** `Authorization: Bearer <token>`

#### 4.5 Get Expiring Contracts
**URL:** `GET http://localhost:5001/api/clients/expiring?days=30`
**Headers:** `Authorization: Bearer <token>`

---

### Phase 5: Asset Management Testing

#### 5.1 Get All Assets
**URL:** `GET http://localhost:5001/api/assets`
**Headers:** `Authorization: Bearer <token>`

#### 5.2 Create Asset
**URL:** `POST http://localhost:5001/api/assets`
**Headers:** `Authorization: Bearer <token>`
**Body:**
```
json
{
  "name": "MacBook Pro 16",
  "assetType": "Laptop",
  "serialNumber": "MBP-2024-001",
  "purchaseDate": "2024-01-15",
  "purchaseCost": 2500,
  "status": "available",
  "location": "Office",
  "description": "Developer laptop"
}
```

#### 5.3 Update Asset
**URL:** `PUT http://localhost:5001/api/assets/:id`
**Headers:** `Authorization: Bearer <token>`
**Body:**
```
json
{
  "status": "assigned",
  "location": "Meeting Room A"
}
```

#### 5.4 Delete Asset
**URL:** `DELETE http://localhost:5001/api/assets/:id`
**Headers:** `Authorization: Bearer <token>`

#### 5.5 Assign Asset
**URL:** `POST http://localhost:5001/api/assets/:id/assign`
**Headers:** `Authorization: Bearer <token>`
**Body:**
```
json
{
  "assignedTo": 1,
  "employeeName": "John Doe",
  "assignmentDate": "2024-01-20",
  "expectedReturnDate": "2024-02-20",
  "notes": "For project work"
}
```

#### 5.6 Return Asset
**URL:** `POST http://localhost:5001/api/assets/:id/return`
**Headers:** `Authorization: Bearer <token>`
**Body:**
```
json
{
  "returnDate": "2024-02-15",
  "condition": "good",
  "notes": "Returned in good condition"
}
```

#### 5.7 Create Maintenance Record
**URL:** `POST http://localhost:5001/api/assets/:id/maintenance`
**Headers:** `Authorization: Bearer <token>`
**Body:**
```
json
{
  "maintenanceType": "repair",
  "maintenanceDate": "2024-02-01",
  "cost": 200,
  "description": "Battery replacement",
  "vendor": "Apple Service Center"
}
```

---

### Phase 6: Dashboard Testing

#### 6.1 Dashboard Overview
**URL:** `GET http://localhost:5001/api/dashboard/overview`
**Headers:** `Authorization: Bearer <token>`

#### 6.2 CRM Summary
**URL:** `GET http://localhost:5001/api/dashboard/crm-summary`
**Headers:** `Authorization: Bearer <token>`

#### 6.3 Asset Summary
**URL:** `GET http://localhost:5001/api/dashboard/asset-summary`
**Headers:** `Authorization: Bearer <token>`

---

### Phase 7: Reports Testing

#### 7.1 Lead Conversion Report
**URL:** `GET http://localhost:5001/api/reports/lead-conversion?startDate=2024-01-01&endDate=2024-12-31`
**Headers:** `Authorization: Bearer <token>`

#### 7.2 Sales Performance Report
**URL:** `GET http://localhost:5001/api/reports/sales-performance?startDate=2024-01-01&endDate=2024-12-31`
**Headers:** `Authorization: Bearer <token>`

#### 7.3 Monthly Revenue Report
**URL:** `GET http://localhost:5001/api/reports/monthly-revenue?year=2024`
**Headers:** `Authorization: Bearer <token>`

#### 7.4 Asset Report
**URL:** `GET http://localhost:5001/api/reports/assets`
**Headers:** `Authorization: Bearer <token>`

#### 7.5 Asset Allocation Report
**URL:** `GET http://localhost:5001/api/reports/asset-allocation`
**Headers:** `Authorization: Bearer <token>`

#### 7.6 Maintenance Cost Report
**URL:** `GET http://localhost:5001/api/reports/maintenance-cost?year=2024`
**Headers:** `Authorization: Bearer <token>`

#### 7.7 Pipeline Overview
**URL:** `GET http://localhost:5001/api/reports/pipeline`
**Headers:** `Authorization: Bearer <token>`

#### 7.8 Target Achievement Report
**URL:** `GET http://localhost:5001/api/reports/target-achievement?year=2024`
**Headers:** `Authorization: Bearer <token>`

---

## Testing via Frontend (Browser)

### Login Page
1. Navigate to http://localhost:5173
2. Test with credentials:
   - Admin: admin@infiap.com / admin123
   - Manager: manager@infiap.com / manager123
   - Sales: sales@infiap.com / sales123

### Dashboard
- Verify overview cards show correct counts
- Verify recent activities are displayed
- Check CRM and Asset summaries

### Leads Module
- Create, read, update, delete leads
- Filter leads by status
- Search leads
- Assign leads to users

### Clients Module
- Create, read, update, delete clients
- View contact information
- Check contract status

### Assets Module
- Create, read, update, delete assets
- Assign assets to employees
- Return assets
- Log maintenance records

### Reports
- Generate and view all report types
- Export reports (if available)

### User Management (Admin only)
- Create new users
- Edit user details
- Deactivate users
- Assign roles

---

## Test Credentials

| Role    | Email                    | Password     |
|---------|--------------------------|--------------|
| Admin   | admin@infiap.com         | admin123     |
| Manager | manager@infiap.com       | manager123   |
| Sales   | sales@infiap.com         | sales123     |

---

## Common Issues to Check

1. **Authentication**: Token expiration, invalid credentials
2. **Authorization**: Role-based access control
3. **Validation**: Required fields, email format
4. **Database**: Relationships, foreign keys
5. **Error Handling**: Proper error messages

---

## Notes
- Use Postman or similar tool for API testing
- Always include `Authorization: Bearer <token>` header for protected routes
- Test both positive and negative scenarios
- Check error responses for proper error messages
