import mongoose from 'mongoose';

const logSchema = new mongoose.Schema({
  title: String,
  category: String,
  location: String,
  tenant: String,
  priority: String,
  status: String,
  notes: String,
  followUp: Boolean,
}, { timestamps: true });

export default mongoose.models.Log || mongoose.model('Log', logSchema);
