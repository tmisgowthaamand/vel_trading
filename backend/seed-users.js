import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './src/models/User.js';

dotenv.config();

// Test users data
const testUsers = [
  {
    name: 'Rajesh Kumar',
    phoneNumber: '9876543210',
    location: 'Anna Nagar, Chennai',
    pincode: '600040',
    paymentMethod: 'upi',
  },
  {
    name: 'Priya Sharma',
    phoneNumber: '9988776655',
    location: 'T Nagar, Chennai',
    pincode: '600017',
    paymentMethod: 'card',
  },
  {
    name: 'Arun Prakash',
    phoneNumber: '9123456789',
    location: 'Velachery, Chennai',
    pincode: '600042',
    paymentMethod: 'cash',
  },
  {
    name: 'Lakshmi Devi',
    phoneNumber: '9445566778',
    location: 'Adyar, Chennai',
    pincode: '600020',
    paymentMethod: 'upi',
  },
  {
    name: 'Suresh Babu',
    phoneNumber: '9876512345',
    location: 'Mylapore, Chennai',
    pincode: '600004',
    paymentMethod: 'card',
  },
];

const seedUsers = async () => {
  try {
    console.log('🔄 Connecting to MongoDB...\n');
    
    const mongoURI = `${process.env.MONGODB_URI}${process.env.DB_NAME}?retryWrites=true&w=majority`;
    
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('✅ MongoDB Connected!\n');

    // Clear existing users (optional - comment out if you want to keep existing data)
    console.log('🗑️  Clearing existing users...');
    await User.deleteMany({});
    console.log('✅ Existing users cleared\n');

    // Insert test users
    console.log('📝 Adding test users...\n');
    const createdUsers = await User.insertMany(testUsers);

    console.log('✅ Successfully added test users:\n');
    console.log('═══════════════════════════════════════════════════════════════');
    
    createdUsers.forEach((user, index) => {
      console.log(`\n👤 User ${index + 1}:`);
      console.log(`   ID: ${user._id}`);
      console.log(`   Name: ${user.name}`);
      console.log(`   Phone: ${user.phoneNumber}`);
      console.log(`   Location: ${user.location}`);
      console.log(`   Pincode: ${user.pincode}`);
      console.log(`   Payment: ${user.paymentMethod.toUpperCase()}`);
      console.log(`   Created: ${user.createdAt.toLocaleString()}`);
    });

    console.log('\n═══════════════════════════════════════════════════════════════');
    console.log(`\n📊 Total users created: ${createdUsers.length}`);
    console.log('\n✨ Database seeding completed successfully!\n');

    // Close connection
    await mongoose.connection.close();
    console.log('👋 Database connection closed\n');
    
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Error seeding database:', error.message);
    process.exit(1);
  }
};

// Run the seed function
seedUsers();
