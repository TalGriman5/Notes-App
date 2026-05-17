import mongoose from 'mongoose';
import dotenv from 'dotenv';

// load env vars so we don't leak the mongo password
dotenv.config();

export const connectDB = async () => {
  try {
    const mongoUrl = process.env.MONGODB_CONNECTION_URL;
    
    if (!mongoUrl) {
      throw new Error("Missing MONGODB_CONNECTION_URL in .env");
    }

    // connecting to atlas
    await mongoose.connect(mongoUrl);
    console.log("Connected to MongoDB Atlas");
  } catch (error) {
    console.error("DB connection failed:", error);
    // kill the server if db connection fails, no point in running
    process.exit(1); 
  }
};