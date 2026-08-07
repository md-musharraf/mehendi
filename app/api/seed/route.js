import { NextResponse } from 'next/server';
import { seedDefaultData } from '@/lib/seedData';

export async function POST() {
  try {
    await seedDefaultData();
    return NextResponse.json({ success: true, message: 'Database seeded successfully' });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
