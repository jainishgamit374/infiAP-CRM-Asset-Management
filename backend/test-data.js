// Script to add test data for deep testing
const axios = require('axios');

const API_URL = 'http://localhost:5001/api';
const TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwiZW1haWwiOiJhZG1pbkBpbmZpYXAuY29tIiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzcxMzI2MDA5LCJleHAiOjE3NzE0MTI0MDl9.6YN8b26J-YVDt5TSVUPxdUsraHL2woe4f5B6KD5_kDw';

const headers = {
  'Authorization': `Bearer ${TOKEN}`,
  'Content-Type': 'application/json'
};

async function createLeads() {
  const leads = [
    { name: 'Emily Davis', email: 'emily@example.com', company: 'Innovation Labs', status: 'new', value: 45000 },
    { name: 'Chris Taylor', email: 'chris@example.com', company: 'Tech Giants', status: 'contacted', value: 85000 },
    { name: 'Amanda White', email: 'amanda@example.com', company: 'Cloud Systems', status: 'proposal_sent', value: 150000 },
    { name: 'Robert Miller', email: 'robert@example.com', company: 'Data Corp', status: 'won', value: 320000 },
    { name: 'Jennifer Wilson', email: 'jennifer@example.com', company: 'Smart Tech', status: 'lost', value: 65000 },
    { name: 'Michael Brown', email: 'michael@example.com', company: 'App Solutions', status: 'new', value: 28000 },
    { name: 'Jessica Garcia', email: 'jessica@example.com', company: 'Web Services', status: 'contacted', value: 92000 },
    { name: 'Daniel Martinez', email: 'daniel@example.com', company: 'Software Hub', status: 'negotiation', value: 210000 },
    { name: 'Michelle Lee', email: 'michelle@example.com', company: 'Code Factory', status: 'won', value: 175000 },
    { name: 'Kevin Thompson', email: 'kevin@example.com', company: 'Tech Innovators', status: 'proposal_sent', value: 135000 },
    { name: 'Laura Harris', email: 'laura@example.com', company: 'Digital Labs', status: 'new', value: 55000 },
    { name: 'Brian Clark', email: 'brian@example.com', company: 'Cloud Tech', status: 'contacted', value: 78000 }
  ];

  console.log('Creating leads...');
  for (const lead of leads) {
    try {
      await axios.post(`${API_URL}/leads`, lead, { headers });
      console.log(`Created lead: ${lead.name}`);
    } catch (err) {
      console.error(`Error creating lead ${lead.name}:`, err.message);
    }
  }
  console.log('Leads created!');
}

async function createClients() {
  const clients = [
    { companyName: 'Acme Corporation', gstNumber: '29AAAAA0000A1Z1', contractValue: 500000, industry: 'IT' },
    { companyName: 'Tech Innovators', gstNumber: '29BBBBB0000B2Z2', contractValue: 750000, industry: 'Software' },
    { companyName: 'Global Solutions', gstNumber: '29CCCCC0000C3Z3', contractValue: 300000, industry: 'Consulting' },
    { companyName: 'Digital Enterprises', gstNumber: '29DDDDD0000D4Z4', contractValue: 450000, industry: 'E-commerce' },
    { companyName: 'Cloud Systems Inc', gstNumber: '29EEEEE0000E5Z5', contractValue: 600000, industry: 'Cloud' },
    { companyName: 'Data Dynamics', gstNumber: '29FFFFF0000F6Z6', contractValue: 350000, industry: 'Data Analytics' },
    { companyName: 'Innovation Hub', gstNumber: '27GGGGG0000G7Z7', contractValue: 800000, industry: 'R&D' },
    { companyName: 'Tech Masters', gstNumber: '27HHHHH0000H8Z8', contractValue: 550000, industry: 'IT Services' },
    { companyName: 'Software Solutions', gstNumber: '27IIIII0000I9Z9', contractValue: 400000, industry: 'Software' },
    { companyName: 'Web Wizards', gstNumber: '27JJJJJ0000J1Z1', contractValue: 250000, industry: 'Web Development' },
    { companyName: 'App Developers Co', gstNumber: '27KKKKK0000K2Z2', contractValue: 700000, industry: 'Mobile Apps' },
    { companyName: 'Cloud Nine Ltd', gstNumber: '27LLLLL0000L3Z3', contractValue: 900000, industry: 'Cloud Services' }
  ];

  console.log('Creating clients...');
  for (const client of clients) {
    try {
      await axios.post(`${API_URL}/clients`, client, { headers });
      console.log(`Created client: ${client.companyName}`);
    } catch (err) {
      console.error(`Error creating client ${client.companyName}:`, err.message);
    }
  }
  console.log('Clients created!');
}

async function createAssets() {
  const assets = [
    { assetType: 'Laptop', assetTag: 'LAP002', brandModel: 'MacBook Pro M2', purchaseCost: 180000 },
    { assetType: 'Laptop', assetTag: 'LAP003', brandModel: 'HP EliteBook', purchaseCost: 85000 },
    { assetType: 'Desktop', assetTag: 'DES001', brandModel: 'Dell OptiPlex', purchaseCost: 55000 },
    { assetType: 'Desktop', assetTag: 'DES002', brandModel: 'HP Pavilion', purchaseCost: 65000 },
    { assetType: 'Monitor', assetTag: 'MON001', brandModel: 'Dell UltraSharp 27"', purchaseCost: 35000 },
    { assetType: 'Monitor', assetTag: 'MON002', brandModel: 'LG 32" 4K', purchaseCost: 45000 },
    { assetType: 'Printer', assetTag: 'PRT001', brandModel: 'HP LaserJet', purchaseCost: 25000 },
    { assetType: 'Printer', assetTag: 'PRT002', brandModel: 'Canon ImageRunner', purchaseCost: 85000 },
    { assetType: 'Scanner', assetTag: 'SCN001', brandModel: 'Epson Perfection', purchaseCost: 15000 },
    { assetType: 'Router', assetTag: 'RTR001', brandModel: 'Cisco Catalyst', purchaseCost: 45000 },
    { assetType: 'Switch', assetTag: 'SWT001', brandModel: 'Netgear Pro', purchaseCost: 12000 },
    { assetType: 'Phone', assetTag: 'PHN001', brandModel: 'iPhone 15 Pro', purchaseCost: 120000 },
    { assetType: 'Tablet', assetTag: 'TBL001', brandModel: 'iPad Pro 12.9"', purchaseCost: 95000 },
    { assetType: 'Camera', assetTag: 'CAM001', brandModel: 'Sony Alpha', purchaseCost: 85000 },
    { assetType: 'Projector', assetTag: 'PRJ001', brandModel: 'Epson EB-2250U', purchaseCost: 75000 }
  ];

  console.log('Creating assets...');
  for (const asset of assets) {
    try {
      await axios.post(`${API_URL}/assets`, asset, { headers });
      console.log(`Created asset: ${asset.assetTag} - ${asset.brandModel}`);
    } catch (err) {
      console.error(`Error creating asset ${asset.assetTag}:`, err.message);
    }
  }
  console.log('Assets created!');
}

async function main() {
  console.log('=== Starting Test Data Creation ===');
  await createLeads();
  await createClients();
  await createAssets();
  console.log('=== Test Data Creation Complete ===');
}

main().catch(console.error);
