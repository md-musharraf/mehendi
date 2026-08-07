import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import ClassItem from '@/models/ClassItem';
import { defaultClasses, seedDefaultData } from '@/lib/seedData';

export async function GET() {
  try {
    await connectToDatabase();
    await seedDefaultData();
    const classes = await ClassItem.find({}).sort({ createdAt: 1 });
    return NextResponse.json(classes);
  } catch (error) {
    console.error('API Error /api/classes GET:', error.message);
    return NextResponse.json(defaultClasses);
  }
}

export async function POST(request) {
  try {
    await connectToDatabase();
    const body = await request.json();
    const newClass = await ClassItem.create(body);
    return NextResponse.json(newClass, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    await connectToDatabase();
    const body = await request.json();
    const { id, ...updateData } = body;
    const updated = await ClassItem.findOneAndUpdate({ id }, updateData, { new: true });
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
    await ClassItem.deleteOne({ id });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
