import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import Testimonial from '@/models/Testimonial';
import { defaultTestimonials, seedDefaultData } from '@/lib/seedData';

export async function GET() {
  try {
    await connectToDatabase();
    await seedDefaultData();
    const testimonials = await Testimonial.find({}).sort({ createdAt: 1 });
    return NextResponse.json(testimonials);
  } catch (error) {
    console.error('API Error /api/testimonials GET:', error.message);
    return NextResponse.json(defaultTestimonials);
  }
}

export async function POST(request) {
  try {
    await connectToDatabase();
    const body = await request.json();
    const newItem = await Testimonial.create(body);
    return NextResponse.json(newItem, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PUT(request) {
  try {
    await connectToDatabase();
    const body = await request.json();
    const { id, ...updateData } = body;
    const updated = await Testimonial.findOneAndUpdate({ id }, updateData, { new: true });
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
    await Testimonial.deleteOne({ id });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
