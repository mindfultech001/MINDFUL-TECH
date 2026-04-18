import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

if (!process.env.MONGODB_URI) {
  console.error('❌ MONGODB_URI environment variable is not set.');
  console.error('Create a backend/.env file and add: MONGODB_URI=your_connection_string');
  process.exit(1);
}

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB successfully!');
    process.exit(0);
  })
  .catch((e) => {
    console.log('❌ Connection Error:', e.message);
    process.exit(1);
  });