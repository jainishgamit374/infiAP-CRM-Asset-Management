const { sequelize, User } = require('../models');

const initializeDatabase = async () => {
  try {
    console.log('Syncing database...');
    await sequelize.sync({ force: true });
    console.log('Database synced successfully');

    // Create default admin user
    // NOTE: Pass plain password - User model's beforeCreate hook will hash it
    const adminUser = await User.create({
      name: 'Admin',
      email: 'admin@infiap.com',
      password: 'admin123', // Plain password - will be hashed by User model's hook
      role: 'admin',
      phone: '9876543210',
      department: 'IT',
      isActive: true
    });
    console.log('Default admin user created:', adminUser.email);

    // Create demo users
    // NOTE: Pass plain passwords - User model's beforeCreate hook will hash them
    const demoUsers = [
      { name: 'Sales Manager', email: 'manager@infiap.com', password: 'manager123', role: 'manager', department: 'Sales', phone: '9876543211', isActive: true },
      { name: 'Sales Executive', email: 'sales@infiap.com', password: 'sales123', role: 'sales', department: 'Sales', phone: '9876543212', isActive: true },
      { name: 'IT Admin', email: 'it@infiap.com', password: 'it123', role: 'it', department: 'IT', phone: '9876543213', isActive: true },
      { name: 'HR Manager', email: 'hr@infiap.com', password: 'hr123', role: 'hr', department: 'HR', phone: '9876543214', isActive: true }
    ];

    for (const user of demoUsers) {
      await User.create(user);
    }
    console.log('Demo users created');

    console.log('\n=== Login Credentials ===');
    console.log('Admin: admin@infiap.com / admin123');
    console.log('Manager: manager@infiap.com / manager123');
    console.log('Sales: sales@infiap.com / sales123');
    console.log('IT: it@infiap.com / it123');
    console.log('HR: hr@infiap.com / hr123');
    console.log('============================\n');

    process.exit(0);
  } catch (error) {
    console.error('Database initialization error:', error);
    process.exit(1);
  }
};

initializeDatabase();
