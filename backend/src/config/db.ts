import mongoose from 'mongoose';
import { MONGO_URI } from './env.js';

export const connectDB = async (): Promise<void> => {
  try {

    if (!MONGO_URI) {
      throw new Error('MONGO_URI is not defined in environment variables');
    }

    const conn = await mongoose.connect(MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Database connection error: ${(error as Error).message}`);
    process.exit(1);
  }
};