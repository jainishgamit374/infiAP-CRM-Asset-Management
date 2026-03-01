// Script to seed test data directly into the database
const { sequelize, User, Lead, Client, Asset, Contact, AssetAssignment, Maintenance, AuditLog } = require('./src/models');

const seedDatabase = async () => {
  try {
    console.log('Connecting to database...');
    await sequelize.authenticate();
    console.log('Connected to database');

    // Check if data already exists
    const existingLeads = await Lead.count();
    if (existingLeads > 0) {
      console.log(`Database already has ${existingLeads} leads. Skipping seed.`);
      console.log('To re-seed, you would need to reset the database first.');
      process.exit(0);
    }

    console.log('\n=== Seeding Test Data ===\n');

    // Create Leads (27 records - 12 original + 15 new)
    const leads = [
      { name: 'Emily Davis', email: 'emily@example.com', company: 'Innovation Labs', status: 'new', value: 45000, phone: '9876543210', source: 'Website' },
      { name: 'Chris Taylor', email: 'chris@example.com', company: 'Tech Giants', status: 'contacted', value: 85000, phone: '9876543211', source: 'Referral' },
      { name: 'Amanda White', email: 'amanda@example.com', company: 'Cloud Systems', status: 'proposal_sent', value: 150000, phone: '9876543212', source: 'LinkedIn' },
      { name: 'Robert Miller', email: 'robert@example.com', company: 'Data Corp', status: 'won', value: 320000, phone: '9876543213', source: 'Website' },
      { name: 'Jennifer Wilson', email: 'jennifer@example.com', company: 'Smart Tech', status: 'lost', value: 65000, phone: '9876543214', source: 'Cold Call' },
      { name: 'Michael Brown', email: 'michael@example.com', company: 'App Solutions', status: 'new', value: 28000, phone: '9876543215', source: 'Website' },
      { name: 'Jessica Garcia', email: 'jessica@example.com', company: 'Web Services', status: 'contacted', value: 92000, phone: '9876543216', source: 'Referral' },
      { name: 'Daniel Martinez', email: 'daniel@example.com', company: 'Software Hub', status: 'negotiation', value: 210000, phone: '9876543217', source: 'LinkedIn' },
      { name: 'Michelle Lee', email: 'michelle@example.com', company: 'Code Factory', status: 'won', value: 175000, phone: '9876543218', source: 'Website' },
      { name: 'Kevin Thompson', email: 'kevin@example.com', company: 'Tech Innovators', status: 'proposal_sent', value: 135000, phone: '9876543219', source: 'Cold Call' },
      { name: 'Laura Harris', email: 'laura@example.com', company: 'Digital Labs', status: 'new', value: 55000, phone: '9876543220', source: 'Website' },
      { name: 'Brian Clark', email: 'brian@example.com', company: 'Cloud Tech', status: 'contacted', value: 78000, phone: '9876543221', source: 'Referral' },
      // New Leads (15 additional)
      { name: 'Sarah Johnson', email: 'sarah@example.com', company: 'NextGen Solutions', status: 'new', value: 62000, phone: '9876543222', source: 'Website' },
      { name: 'David Wilson', email: 'david.w@example.com', company: 'TechStart Inc', status: 'contacted', value: 95000, phone: '9876543223', source: 'LinkedIn' },
      { name: 'Lisa Anderson', email: 'lisa@example.com', company: 'Digital Dreams', status: 'proposal_sent', value: 125000, phone: '9876543224', source: 'Referral' },
      { name: 'James Taylor', email: 'james.t@example.com', company: 'Cloud9 Systems', status: 'new', value: 48000, phone: '9876543225', source: 'Website' },
      { name: 'Maria Garcia', email: 'maria.g@example.com', company: 'Innovate Tech', status: 'contacted', value: 88000, phone: '9876543226', source: 'Cold Call' },
      { name: 'Richard Brown', email: 'richard@example.com', company: 'DataPro Solutions', status: 'negotiation', value: 195000, phone: '9876543227', source: 'LinkedIn' },
      { name: 'Patricia Martinez', email: 'patricia@example.com', company: 'WebWorks', status: 'won', value: 245000, phone: '9876543228', source: 'Website' },
      { name: 'Thomas Davis', email: 'thomas.d@example.com', company: 'AppVenture', status: 'proposal_sent', value: 156000, phone: '9876543229', source: 'Referral' },
      { name: 'Nancy Rodriguez', email: 'nancy@example.com', company: 'TechFlow', status: 'new', value: 72000, phone: '9876543230', source: 'Website' },
      { name: 'Christopher Lee', email: 'chris.l@example.com', company: 'CloudBase', status: 'contacted', value: 112000, phone: '9876543231', source: 'LinkedIn' },
      { name: 'Barbara Wilson', email: 'barbara@example.com', company: 'DataVault', status: 'lost', value: 58000, phone: '9876543232', source: 'Cold Call' },
      { name: 'Matthew Thomas', email: 'matthew@example.com', company: 'InnovateLab', status: 'new', value: 83000, phone: '9876543233', source: 'Website' },
      { name: 'Elizabeth Jackson', email: 'elizabeth@example.com', company: 'TechSphere', status: 'contacted', value: 142000, phone: '9876543234', source: 'Referral' },
      { name: 'Andrew White', email: 'andrew@example.com', company: 'CloudFirst', status: 'proposal_sent', value: 168000, phone: '9876543235', source: 'LinkedIn' },
      { name: 'Susan Harris', email: 'susan@example.com', company: 'DataConnect', status: 'new', value: 95000, phone: '9876543236', source: 'Website' }
    ];

    console.log('Creating leads...');
    for (const lead of leads) {
      await Lead.create(lead);
    }
    console.log(`Created ${leads.length} leads`);

    // Create Clients (22 records - 12 original + 10 new)
    const clients = [
      { companyName: 'Acme Corporation', gstNumber: '29AAAAA0000A1Z1', contractValue: 500000, industry: 'IT', email: 'contact@acme.com', phone: '9876543222', address: 'Bangalore' },
      { companyName: 'Tech Innovators', gstNumber: '29BBBBB0000B2Z2', contractValue: 750000, industry: 'Software', email: 'contact@techinnovators.com', phone: '9876543223', address: 'Mumbai' },
      { companyName: 'Global Solutions', gstNumber: '29CCCCC0000C3Z3', contractValue: 300000, industry: 'Consulting', email: 'contact@globalsolutions.com', phone: '9876543224', address: 'Delhi' },
      { companyName: 'Digital Enterprises', gstNumber: '29DDDDD0000D4Z4', contractValue: 450000, industry: 'E-commerce', email: 'contact@digitalenterprises.com', phone: '9876543225', address: 'Hyderabad' },
      { companyName: 'Cloud Systems Inc', gstNumber: '29EEEEE0000E5Z5', contractValue: 600000, industry: 'Cloud', email: 'contact@cloudsystems.com', phone: '9876543226', address: 'Pune' },
      { companyName: 'Data Dynamics', gstNumber: '29FFFFF0000F6Z6', contractValue: 350000, industry: 'Data Analytics', email: 'contact@datadynamics.com', phone: '9876543227', address: 'Chennai' },
      { companyName: 'Innovation Hub', gstNumber: '27GGGGG0000G7Z7', contractValue: 800000, industry: 'R&D', email: 'contact@innovationhub.com', phone: '9876543228', address: 'Bangalore' },
      { companyName: 'Tech Masters', gstNumber: '27HHHHH0000H8Z8', contractValue: 550000, industry: 'IT Services', email: 'contact@techmasters.com', phone: '9876543229', address: 'Mumbai' },
      { companyName: 'Software Solutions', gstNumber: '27IIIII0000I9Z9', contractValue: 400000, industry: 'Software', email: 'contact@softwaresolutions.com', phone: '9876543230', address: 'Delhi' },
      { companyName: 'Web Wizards', gstNumber: '27JJJJJ0000J1Z1', contractValue: 250000, industry: 'Web Development', email: 'contact@webwizards.com', phone: '9876543231', address: 'Hyderabad' },
      { companyName: 'App Developers Co', gstNumber: '27KKKKK0000K2Z2', contractValue: 700000, industry: 'Mobile Apps', email: 'contact@appdevelopers.com', phone: '9876543232', address: 'Pune' },
      { companyName: 'Cloud Nine Ltd', gstNumber: '27LLLLL0000L3Z3', contractValue: 900000, industry: 'Cloud Services', email: 'contact@cloudnine.com', phone: '9876543233', address: 'Chennai' },
      // New Clients (10 additional)
      { companyName: 'TechVentures Inc', gstNumber: '27MMMMM0000M4Z4', contractValue: 650000, industry: 'Technology', email: 'contact@techventures.com', phone: '9876543234', address: 'Bangalore' },
      { companyName: 'DataStream Corp', gstNumber: '27NNNNN0000N5Z5', contractValue: 480000, industry: 'Data Services', email: 'contact@datastream.com', phone: '9876543235', address: 'Mumbai' },
      { companyName: 'InnovateSoft', gstNumber: '27OOOOO0000O6Z6', contractValue: 520000, industry: 'Software', email: 'contact@innovatesoft.com', phone: '9876543236', address: 'Hyderabad' },
      { companyName: 'CloudBridge', gstNumber: '27PPPPP0000P7Z7', contractValue: 750000, industry: 'Cloud Computing', email: 'contact@cloudbridge.com', phone: '9876543237', address: 'Pune' },
      { companyName: 'TechLogic', gstNumber: '27QQQQQ0000Q8Z8', contractValue: 380000, industry: 'IT Consulting', email: 'contact@techlogic.com', phone: '9876543238', address: 'Chennai' },
      { companyName: 'DataPulse', gstNumber: '27RRRRR0000R9Z9', contractValue: 620000, industry: 'Analytics', email: 'contact@datapulse.com', phone: '9876543239', address: 'Delhi' },
      { companyName: 'InnovateTech', gstNumber: '27SSSSS0000S1Z1', contractValue: 850000, industry: 'Technology', email: 'contact@innovatetech.com', phone: '9876543240', address: 'Bangalore' },
      { companyName: 'CloudPeak', gstNumber: '27TTTTT0000T2Z2', contractValue: 550000, industry: 'Cloud Services', email: 'contact@cloudpeak.com', phone: '9876543241', address: 'Mumbai' },
      { companyName: 'TechHorizon', gstNumber: '27UUUUU0000U3Z3', contractValue: 920000, industry: 'IT Solutions', email: 'contact@techhorizon.com', phone: '9876543242', address: 'Hyderabad' },
      { companyName: 'DataForge', gstNumber: '27VVVVV0000V4Z4', contractValue: 420000, industry: 'Data Management', email: 'contact@dataforge.com', phone: '9876543243', address: 'Pune' }
    ];

    console.log('Creating clients...');
    for (const client of clients) {
      await Client.create(client);
    }
    console.log(`Created ${clients.length} clients`);

    // Create Assets (26 records - 16 original + 10 new)
    const assets = [
      { assetType: 'Laptop', assetTag: 'LAP001', brandModel: 'MacBook Pro M1', purchaseDate: '2023-01-15', purchaseCost: 150000, status: 'available', warrantyExpiry: '2026-01-15' },
      { assetType: 'Laptop', assetTag: 'LAP002', brandModel: 'MacBook Pro M2', purchaseDate: '2023-03-20', purchaseCost: 180000, status: 'available', warrantyExpiry: '2026-03-20' },
      { assetType: 'Laptop', assetTag: 'LAP003', brandModel: 'HP EliteBook', purchaseDate: '2023-02-10', purchaseCost: 85000, status: 'assigned', warrantyExpiry: '2026-02-10' },
      { assetType: 'Desktop', assetTag: 'DES001', brandModel: 'Dell OptiPlex', purchaseDate: '2022-11-05', purchaseCost: 55000, status: 'available', warrantyExpiry: '2025-11-05' },
      { assetType: 'Desktop', assetTag: 'DES002', brandModel: 'HP Pavilion', purchaseDate: '2023-01-25', purchaseCost: 65000, status: 'assigned', warrantyExpiry: '2026-01-25' },
      { assetType: 'Monitor', assetTag: 'MON001', brandModel: 'Dell UltraSharp 27"', purchaseDate: '2023-02-14', purchaseCost: 35000, status: 'available', warrantyExpiry: '2026-02-14' },
      { assetType: 'Monitor', assetTag: 'MON002', brandModel: 'LG 32" 4K', purchaseDate: '2023-03-01', purchaseCost: 45000, status: 'assigned', warrantyExpiry: '2026-03-01' },
      { assetType: 'Printer', assetTag: 'PRT001', brandModel: 'HP LaserJet', purchaseDate: '2022-12-10', purchaseCost: 25000, status: 'available', warrantyExpiry: '2025-12-10' },
      { assetType: 'Printer', assetTag: 'PRT002', brandModel: 'Canon ImageRunner', purchaseDate: '2023-01-05', purchaseCost: 85000, status: 'available', warrantyExpiry: '2026-01-05' },
      { assetType: 'Scanner', assetTag: 'SCN001', brandModel: 'Epson Perfection', purchaseDate: '2022-10-20', purchaseCost: 15000, status: 'available', warrantyExpiry: '2025-10-20' },
      { assetType: 'Router', assetTag: 'RTR001', brandModel: 'Cisco Catalyst', purchaseDate: '2022-09-15', purchaseCost: 45000, status: 'available', warrantyExpiry: '2025-09-15' },
      { assetType: 'Switch', assetTag: 'SWT001', brandModel: 'Netgear Pro', purchaseDate: '2022-08-10', purchaseCost: 12000, status: 'available', warrantyExpiry: '2025-08-10' },
      { assetType: 'Phone', assetTag: 'PHN001', brandModel: 'iPhone 15 Pro', purchaseDate: '2023-09-22', purchaseCost: 120000, status: 'assigned', warrantyExpiry: '2026-09-22' },
      { assetType: 'Tablet', assetTag: 'TBL001', brandModel: 'iPad Pro 12.9"', purchaseDate: '2023-04-15', purchaseCost: 95000, status: 'available', warrantyExpiry: '2026-04-15' },
      { assetType: 'Camera', assetTag: 'CAM001', brandModel: 'Sony Alpha', purchaseDate: '2023-02-28', purchaseCost: 85000, status: 'available', warrantyExpiry: '2026-02-28' },
      { assetType: 'Projector', assetTag: 'PRJ001', brandModel: 'Epson EB-2250U', purchaseDate: '2022-07-12', purchaseCost: 75000, status: 'available', warrantyExpiry: '2025-07-12' },
      // New Assets (10 additional)
      { assetType: 'Laptop', assetTag: 'LAP004', brandModel: 'Dell XPS 15', purchaseDate: '2023-05-10', purchaseCost: 165000, status: 'available', warrantyExpiry: '2026-05-10' },
      { assetType: 'Laptop', assetTag: 'LAP005', brandModel: 'Lenovo ThinkPad X1', purchaseDate: '2023-06-15', purchaseCost: 145000, status: 'assigned', warrantyExpiry: '2026-06-15' },
      { assetType: 'Desktop', assetTag: 'DES003', brandModel: 'Apple iMac 24"', purchaseDate: '2023-04-20', purchaseCost: 135000, status: 'available', warrantyExpiry: '2026-04-20' },
      { assetType: 'Monitor', assetTag: 'MON003', brandModel: 'Samsung 32" curved', purchaseDate: '2023-05-25', purchaseCost: 42000, status: 'assigned', warrantyExpiry: '2026-05-25' },
      { assetType: 'Monitor', assetTag: 'MON004', brandModel: 'ASUS ProArt 27"', purchaseDate: '2023-06-30', purchaseCost: 55000, status: 'available', warrantyExpiry: '2026-06-30' },
      { assetType: 'Printer', assetTag: 'PRT003', brandModel: 'Brother HL-L2350DW', purchaseDate: '2023-03-15', purchaseCost: 22000, status: 'available', warrantyExpiry: '2026-03-15' },
      { assetType: 'Tablet', assetTag: 'TBL002', brandModel: 'Samsung Galaxy Tab S9', purchaseDate: '2023-07-10', purchaseCost: 78000, status: 'assigned', warrantyExpiry: '2026-07-10' },
      { assetType: 'Phone', assetTag: 'PHN002', brandModel: 'Samsung Galaxy S24 Ultra', purchaseDate: '2023-08-15', purchaseCost: 125000, status: 'available', warrantyExpiry: '2026-08-15' },
      { assetType: 'Headphones', assetTag: 'HPH001', brandModel: 'Sony WH-1000XM5', purchaseDate: '2023-09-01', purchaseCost: 28000, status: 'assigned', warrantyExpiry: '2026-09-01' },
      { assetType: 'Keyboard', assetTag: 'KBD001', brandModel: 'Logitech MX Keys', purchaseDate: '2023-09-10', purchaseCost: 12000, status: 'available', warrantyExpiry: '2026-09-10' }
    ];

    console.log('Creating assets...');
    for (const asset of assets) {
      await Asset.create(asset);
    }
    console.log(`Created ${assets.length} assets`);

    // Create Contacts (15 records)
    const contacts = [
      { clientId: 1, name: 'John Smith', email: 'john.smith@acme.com', phone: '9876544001', designation: 'CEO', isPrimary: true },
      { clientId: 1, name: 'Emma Wilson', email: 'emma.wilson@acme.com', phone: '9876544002', designation: 'CTO', isPrimary: false },
      { clientId: 2, name: 'Michael Chen', email: 'michael.chen@techinnovators.com', phone: '9876544003', designation: 'Director', isPrimary: true },
      { clientId: 3, name: 'Sophia Martinez', email: 'sophia@globalsolutions.com', phone: '9876544004', designation: 'Manager', isPrimary: true },
      { clientId: 4, name: 'William Johnson', email: 'william@digitalenterprises.com', phone: '9876544005', designation: 'Head of Operations', isPrimary: true },
      { clientId: 5, name: 'Olivia Brown', email: 'olivia@cloudsystems.com', phone: '9876544006', designation: 'VP Engineering', isPrimary: true },
      { clientId: 6, name: 'Benjamin Davis', email: 'benjamin@datadynamics.com', phone: '9876544007', designation: 'Lead Analyst', isPrimary: true },
      { clientId: 7, name: 'Isabella Garcia', email: 'isabella@innovationhub.com', phone: '9876544008', designation: 'R&D Head', isPrimary: true },
      { clientId: 8, name: 'Alexander Lee', email: 'alex.lee@techmasters.com', phone: '9876544009', designation: 'IT Manager', isPrimary: true },
      { clientId: 9, name: 'Mia Thompson', email: 'mia@softwaresolutions.com', phone: '9876544010', designation: 'Project Manager', isPrimary: true },
      { clientId: 10, name: 'Ethan White', email: 'ethan@webwizards.com', phone: '9876544011', designation: 'Tech Lead', isPrimary: true },
      { clientId: 11, name: 'Charlotte Harris', email: 'charlotte@appdevelopers.com', phone: '9876544012', designation: 'CEO', isPrimary: true },
      { clientId: 12, name: 'Henry Clark', email: 'henry@cloudnine.com', phone: '9876544013', designation: 'Director', isPrimary: true },
      { clientId: 13, name: 'Amelia Lewis', email: 'amelia@techventures.com', phone: '9876544014', designation: 'COO', isPrimary: true },
      { clientId: 14, name: 'Sebastian Walker', email: 'sebastian@datastream.com', phone: '9876544015', designation: 'CTO', isPrimary: true }
    ];

    console.log('Creating contacts...');
    for (const contact of contacts) {
      await Contact.create(contact);
    }
    console.log(`Created ${contacts.length} contacts`);

    // Create Asset Assignments (10 records) - using valid asset IDs (1-26) and employee IDs (1-5)
    const assignments = [
      { assetId: 3, employeeId: 2, employeeName: 'Sales Manager', employeeDepartment: 'Sales', assignedDate: '2023-06-01', status: 'active', approvalStatus: 'approved', approvedBy: 1, approvedDate: '2023-06-01' },
      { assetId: 5, employeeId: 3, employeeName: 'Sales Executive', employeeDepartment: 'Sales', assignedDate: '2023-07-15', status: 'active', approvalStatus: 'approved', approvedBy: 1, approvedDate: '2023-07-15' },
      { assetId: 6, employeeId: 2, employeeName: 'Sales Manager', employeeDepartment: 'Sales', assignedDate: '2023-08-10', status: 'active', approvalStatus: 'approved', approvedBy: 1, approvedDate: '2023-08-10' },
      { assetId: 13, employeeId: 3, employeeName: 'Sales Executive', employeeDepartment: 'Sales', assignedDate: '2023-10-01', status: 'active', approvalStatus: 'approved', approvedBy: 1, approvedDate: '2023-10-01' },
      { assetId: 17, employeeId: 4, employeeName: 'IT Admin', employeeDepartment: 'IT', assignedDate: '2023-06-20', status: 'active', approvalStatus: 'approved', approvedBy: 1, approvedDate: '2023-06-20' },
      { assetId: 20, employeeId: 5, employeeName: 'HR Manager', employeeDepartment: 'HR', assignedDate: '2023-08-05', status: 'active', approvalStatus: 'approved', approvedBy: 1, approvedDate: '2023-08-05' },
      { assetId: 22, employeeId: 2, employeeName: 'Sales Manager', employeeDepartment: 'Sales', assignedDate: '2023-09-15', status: 'active', approvalStatus: 'approved', approvedBy: 1, approvedDate: '2023-09-15' },
      { assetId: 24, employeeId: 4, employeeName: 'IT Admin', employeeDepartment: 'IT', assignedDate: '2023-07-25', status: 'active', approvalStatus: 'approved', approvedBy: 1, approvedDate: '2023-07-25' },
      { assetId: 25, employeeId: 3, employeeName: 'Sales Executive', employeeDepartment: 'Sales', assignedDate: '2023-10-10', status: 'active', approvalStatus: 'approved', approvedBy: 1, approvedDate: '2023-10-10' },
      { assetId: 26, employeeId: 5, employeeName: 'HR Manager', employeeDepartment: 'HR', assignedDate: '2023-09-20', status: 'active', approvalStatus: 'approved', approvedBy: 1, approvedDate: '2023-09-20' }
    ];

    console.log('Creating asset assignments...');
    for (const assignment of assignments) {
      await AssetAssignment.create(assignment);
    }
    console.log(`Created ${assignments.length} asset assignments`);

    // Create Maintenance Records (10 records)
    const maintenanceRecords = [
      { assetId: 1, maintenanceType: 'service', maintenanceDate: '2023-08-15', description: 'Annual laptop service and cleaning', cost: 2500, vendor: 'Apple Service Center', nextMaintenanceDate: '2024-08-15', status: 'completed', performedBy: 'Tech Support Team' },
      { assetId: 2, maintenanceType: 'repair', maintenanceDate: '2023-09-10', description: 'Keyboard replacement due to damage', cost: 8500, vendor: 'Apple Service Center', nextMaintenanceDate: '2024-09-10', status: 'completed', performedBy: 'Tech Support Team' },
      { assetId: 7, maintenanceType: 'inspection', maintenanceDate: '2023-07-20', description: 'Quarterly printer inspection', cost: 1500, vendor: 'HP Service', nextMaintenanceDate: '2024-01-20', status: 'completed', performedBy: 'IT Department' },
      { assetId: 8, maintenanceType: 'repair', maintenanceDate: '2023-10-05', description: 'Toner replacement and calibration', cost: 5500, vendor: 'Canon Service', nextMaintenanceDate: '2024-10-05', status: 'completed', performedBy: 'Tech Support Team' },
      { assetId: 10, maintenanceType: 'service', maintenanceDate: '2023-06-25', description: 'Network equipment maintenance', cost: 3000, vendor: 'Cisco Partner', nextMaintenanceDate: '2024-06-25', status: 'completed', performedBy: 'IT Department' },
      { assetId: 14, maintenanceType: 'upgrade', maintenanceDate: '2023-09-01', description: 'iPadOS upgrade and optimization', cost: 1500, vendor: 'Apple Store', nextMaintenanceDate: '2024-09-01', status: 'completed', performedBy: 'Tech Support Team' },
      { assetId: 15, maintenanceType: 'inspection', maintenanceDate: '2023-08-30', description: 'Camera sensor cleaning and calibration', cost: 3500, vendor: 'Sony Service Center', nextMaintenanceDate: '2024-08-30', status: 'completed', performedBy: 'Tech Support Team' },
      { assetId: 16, maintenanceType: 'service', maintenanceDate: '2023-07-15', description: 'Projector bulb replacement and alignment', cost: 12000, vendor: 'Epson Service', nextMaintenanceDate: '2024-07-15', status: 'completed', performedBy: 'IT Department' },
      { assetId: 19, maintenanceType: 'repair', maintenanceDate: '2023-10-12', description: 'Screen replacement due to crack', cost: 15000, vendor: 'Dell Service Center', nextMaintenanceDate: '2024-10-12', status: 'completed', performedBy: 'Tech Support Team' },
      { assetId: 21, maintenanceType: 'upgrade', maintenanceDate: '2023-09-25', description: 'RAM upgrade from 16GB to 32GB', cost: 8000, vendor: 'Apple Service Center', nextMaintenanceDate: '2024-09-25', status: 'completed', performedBy: 'Tech Support Team' }
    ];

    console.log('Creating maintenance records...');
    for (const record of maintenanceRecords) {
      await Maintenance.create(record);
    }
    console.log(`Created ${maintenanceRecords.length} maintenance records`);

    // Create Audit Logs (10 records)
    const auditLogs = [
      { userId: 1, action: 'LOGIN', entityType: 'User', entityId: 1, details: 'Admin logged in successfully', ipAddress: '192.168.1.100', userAgent: 'Chrome/120.0.0.0' },
      { userId: 1, action: 'CREATE', entityType: 'Lead', entityId: 1, details: 'Created new lead: Emily Davis', ipAddress: '192.168.1.100', userAgent: 'Chrome/120.0.0.0' },
      { userId: 2, action: 'LOGIN', entityType: 'User', entityId: 2, details: 'Manager logged in successfully', ipAddress: '192.168.1.101', userAgent: 'Firefox/121.0' },
      { userId: 1, action: 'CREATE', entityType: 'Client', entityId: 1, details: 'Created new client: Acme Corporation', ipAddress: '192.168.1.100', userAgent: 'Chrome/120.0.0.0' },
      { userId: 3, action: 'LOGIN', entityType: 'User', entityId: 3, details: 'Sales Executive logged in successfully', ipAddress: '192.168.1.102', userAgent: 'Safari/17.0' },
      { userId: 1, action: 'UPDATE', entityType: 'Asset', entityId: 3, details: 'Updated asset status to assigned', ipAddress: '192.168.1.100', userAgent: 'Chrome/120.0.0.0' },
      { userId: 4, action: 'LOGIN', entityType: 'User', entityId: 4, details: 'IT Admin logged in successfully', ipAddress: '192.168.1.103', userAgent: 'Chrome/120.0.0.0' },
      { userId: 1, action: 'CREATE', entityType: 'Asset', entityId: 17, details: 'Created new asset: LAP004 Dell XPS 15', ipAddress: '192.168.1.100', userAgent: 'Chrome/120.0.0.0' },
      { userId: 2, action: 'UPDATE', entityType: 'Lead', entityId: 5, details: 'Updated lead status from new to contacted', ipAddress: '192.168.1.101', userAgent: 'Firefox/121.0' },
      { userId: 1, action: 'DELETE', entityType: 'Lead', entityId: 15, details: 'Deleted lead: Test Lead', ipAddress: '192.168.1.100', userAgent: 'Chrome/120.0.0.0' }
    ];

    console.log('Creating audit logs...');
    for (const log of auditLogs) {
      await AuditLog.create(log);
    }
    console.log(`Created ${auditLogs.length} audit logs`);

    console.log('\n=== Test Data Summary ===');
    console.log(`Leads: ${await Lead.count()}`);
    console.log(`Clients: ${await Client.count()}`);
    console.log(`Assets: ${await Asset.count()}`);
    console.log(`Contacts: ${await Contact.count()}`);
    console.log(`Asset Assignments: ${await AssetAssignment.count()}`);
    console.log(`Maintenance Records: ${await Maintenance.count()}`);
    console.log(`Audit Logs: ${await AuditLog.count()}`);
    console.log('=========================\n');

    console.log('Test data seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
