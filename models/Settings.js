import mongoose from 'mongoose';

const SettingsSchema = new mongoose.Schema({
  key: { type: String, required: true, unique: true, default: 'site_settings' },
  businessName: { type: String, default: 'Nilu Mehendi Art' },
  whatsapp: { type: String, default: '+91XXXXXXXXXX' },
  email: { type: String, default: 'hello@mehendistudio.com' },
  address: { type: String, default: '123 Art Street, Creative City' },
  instagram: { type: String, default: 'https://instagram.com/' },
  facebook: { type: String, default: 'https://facebook.com/' }
}, { timestamps: true });

export default mongoose.models.Settings || mongoose.model('Settings', SettingsSchema);
