import connectToDatabase from '../lib/mongodb.js';
import Settings from '../models/Settings.js';

async function updateDb() {
  try {
    await connectToDatabase();
    console.log('Connected to DB');
    const res = await Settings.findOneAndUpdate(
      { key: 'site_settings' },
      { 
        businessName: 'Nilu Mehendi Art',
        whatsapp: '+919204261238',
        email: 'hello@nilumehendiart.com'
      },
      { upsert: true, new: true }
    );
    console.log('Successfully updated settings in DB:', res);
    process.exit(0);
  } catch (error) {
    console.error('Error updating DB:', error);
    process.exit(1);
  }
}

updateDb();
