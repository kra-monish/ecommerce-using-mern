import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    mongoose.set('strictQuery', true);
    const mongoUri = process.env.MONGO_URI;

    if (!mongoUri) {
      throw new Error('Missing MONGO_URI. Add it to backend/.env or set it in your shell before starting the server.');
    }

    const connection = await mongoose.connect(mongoUri);
    console.log(`MongoDB connected: ${connection.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`);
    process.exit(1);
  }
};
