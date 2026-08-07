import mongoose from 'mongoose';

const TestimonialSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  text: { type: String, required: true },
  rating: { type: Number, required: true, default: 5 },
  date: { type: String, required: true }
}, { timestamps: true });

export default mongoose.models.Testimonial || mongoose.model('Testimonial', TestimonialSchema);
