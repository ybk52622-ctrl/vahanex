import mongoose from 'mongoose';

export async function connectDatabase() {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    throw new Error('MONGODB_URI is missing');
  }

  try {
    console.log('Connecting to MongoDB Atlas...');

    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000
    });

    console.log('MongoDB connected successfully!');
  } catch (error) {
    console.error('MongoDB ERROR NAME:', error.name);
    console.error('MongoDB ERROR MESSAGE:', error.message);
    console.error('MongoDB ERROR DETAILS:', error);

    throw error;
  }
}