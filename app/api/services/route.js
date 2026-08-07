import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Service from '@/models/Service';
import { defaultServices, seedDefaultData } from '@/lib/seedData';

export async function GET() {
  try {
    await connectToDatabase();
    await seedDefaultData();
    const services = await Service.find({}).sort({ createdAt: 1 });
    return NextResponse.json(services);
  } catch (error) {
    console.error('API Error /api/services GET:', error.message);
    return NextResponse.json(defaultServices);
  }
}

export async function POST(request) {
  try {
    await connectToDatabase();
    const body = await request.json();
    const newService = await Service.create(body);
    return NextResponse.json(newService, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    await connectToDatabase();
    const body = await request.json();
    const { id, ...updateData } = body;
    const updated = await Service.findOneAndUpdate({ id }, updateData, { new: true });
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    await Service.deleteOne({ id });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
