import mongoose from 'mongoose';

export async function connectDb(uri) {
  if (!uri || uri === 'mongodb_optional_for_later') return;
  try {
    await mongoose.connect(uri);
    console.log('MongoDB connected');
  } catch (error) {
    console.warn('MongoDB connection skipped:', error.message);
  }
}
