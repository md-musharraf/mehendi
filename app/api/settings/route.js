import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Settings from '@/models/Settings';
import { defaultSettings, seedDefaultData } from '@/lib/seedData';

export async function GET() {
  try {
    await connectToDatabase();
    await seedDefaultData();
    let settings = await Settings.findOne({ key: 'site_settings' });
    if (!settings) {
      settings = defaultSettings;
    }
    return NextResponse.json(settings);
  } catch (error) {
    console.error('API Error /api/settings GET:', error.message);
    return NextResponse.json(defaultSettings);
  }
}

export async function POST(request) {
  try {
    await connectToDatabase();
    const body = await request.json();
    const settings = await Settings.findOneAndUpdate(
      { key: 'site_settings' },
      { ...body, key: 'site_settings' },
      { new: true, upsert: true }
    );
    return NextResponse.json(settings);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
