import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Registration from '@/models/Registration';

export async function GET() {
  try {
    await connectToDatabase();
    const registrations = await Registration.find({}).sort({ createdAt: -1 });
    return NextResponse.json(registrations);
  } catch (error) {
    console.error('API Error /api/registrations GET:', error.message);
    return NextResponse.json([]);
  }
}

export async function POST(request) {
  try {
    await connectToDatabase();
    const body = await request.json();
    const newReg = await Registration.create({
      id: body.id || Date.now().toString(36),
      name: body.name,
      phone: body.phone,
      email: body.email || '',
      classPref: body.classPref || body.class || 'General',
      message: body.message || '',
      date: body.date || new Date().toISOString().split('T')[0]
    });
    return NextResponse.json(newReg, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (id === 'all') {
      await Registration.deleteMany({});
    } else if (id) {
      await Registration.deleteOne({ id });
    }
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
