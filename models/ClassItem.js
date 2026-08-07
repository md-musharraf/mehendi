import mongoose from 'mongoose';

const ClassItemSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  duration: { type: String, required: true },
  type: { type: String, required: true },
  price: { type: String, required: true },
  capacity: { type: Number, required: true, default: 20 },
  enrolled: { type: Number, required: true, default: 0 },
  status: { type: String, required: true, default: 'upcoming' }
}, { timestamps: true });

export default mongoose.models.ClassItem || mongoose.model('ClassItem', ClassItemSchema);
