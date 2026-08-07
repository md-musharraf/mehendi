import mongoose from 'mongoose';

const RegistrationSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String },
  classPref: { type: String, required: true },
  message: { type: String },
  date: { type: String, required: true }
}, { timestamps: true });

export default mongoose.models.Registration || mongoose.model('Registration', RegistrationSchema);
