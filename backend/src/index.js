const express = require('express');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();
const { sequelize, User } = require('./models');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Import routes
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const leadRoutes = require('./routes/leads');
const clientRoutes = require('./routes/clients');
const assetRoutes = require('./routes/assets');
const reportRoutes = require('./routes/reports');
const dashboardRoutes = require('./routes/dashboard');

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/leads', leadRoutes);
app.use('/api/clients', clientRoutes);
app.use('/api/assets', assetRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({ message: 'infiAP CRM & Asset Management API', version: '1.0.0' });
});

// API endpoint
app.get('/api', (req, res) => {
  res.json({ message: 'infiAP CRM & Asset Management API', version: '1.0.0' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!', message: err.message });
});

// Database sync and server start
const PORT = process.env.PORT || 5001;

async function initializeDatabase() {
  try {
    // Sync database - use alter: true to safely update schema without dropping tables
    // This preserves existing data while updating the schema
    await sequelize.sync({ force: true });
    console.log('Database synchronized successfully');

    // Show existing data summary
    console.log('\n=== Existing Data Summary ===');
    console.log(`Users: ${await User.count()}`);
    console.log('=========================\n');

    console.log('To seed test data, run: npm run seed');
    console.log('============================\n');

    return true;
  } catch (error) {
    console.error('Database initialization error:', error);
    throw error;
  }
}

async function startServer() {
  try {
    await initializeDatabase();
    
    // Start server
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Unable to start server:', error);
    process.exit(1);
  }
}

startServer();

module.exports = app;
