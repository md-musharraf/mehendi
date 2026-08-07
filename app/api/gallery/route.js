import { NextResponse } from 'next/server';
import connectToDatabase from '@/lib/mongodb';
import GalleryItem from '@/models/GalleryItem';
import { defaultGallery, seedDefaultData } from '@/lib/seedData';

export async function GET() {
  try {
    await connectToDatabase();
    await seedDefaultData();
    const gallery = await GalleryItem.find({}).sort({ createdAt: 1 });
    return NextResponse.json(gallery);
  } catch (error) {
    console.error('API Error /api/gallery GET:', error.message);
    return NextResponse.json(defaultGallery);
  }
}

export async function POST(request) {
  try {
    await connectToDatabase();
    const body = await request.json();
    const newItem = await GalleryItem.create(body);
    return NextResponse.json(newItem, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    await connectToDatabase();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    await GalleryItem.deleteOne({ id });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
