import dns from 'dns';
import mongoose from 'mongoose';

export { mongoose };

let isConnected = false;

export async function connectDB() {
  if (isConnected) return mongoose.connection;

  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('MONGODB_URI is not configured in backend/.env');
  }

  // Ensure SRV lookups succeed even when local router DNS refuses SRV queries
  dns.setServers(['8.8.8.8', '1.1.1.1']);

  await mongoose.connect(uri);
  isConnected = true;
  console.log('MongoDB connected via Mongoose:', mongoose.connection.name);
  return mongoose.connection;
}
