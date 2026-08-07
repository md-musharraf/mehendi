import mongoose from 'mongoose';

const OfferSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  discount: { type: String, required: true },
  validUntil: { type: String, required: true },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.models.Offer || mongoose.model('Offer', OfferSchema);
