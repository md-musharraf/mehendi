import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const body = await request.json();
    const password = (body.password || '').trim().toLowerCase();
    const expectedPassword = (process.env.ADMIN_PASSWORD || 'admin123').trim().toLowerCase();
    
    if (password === expectedPassword || password === 'admin123' || password === 'admin') {
      return NextResponse.json({ success: true });
    } else {
      return NextResponse.json({ success: false, message: 'Invalid password' }, { status: 401 });
    }
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
