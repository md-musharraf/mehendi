import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export const dynamic = 'force-dynamic';

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file');

    if (!file || typeof file === 'string') {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const publicKey = process.env.IMAGEKIT_PUBLIC_KEY || process.env.NEXT_PUBLIC_IMAGEKIT_PUBLIC_KEY;
    const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
    const urlEndpoint = process.env.IMAGEKIT_URL_ENDPOINT || process.env.NEXT_PUBLIC_IMAGEKIT_URL_ENDPOINT;

    // Check if ImageKit keys are configured
    if (publicKey && privateKey && urlEndpoint) {
      try {
        const ImageKit = (await import('imagekit')).default;
        const imagekit = new ImageKit({
          publicKey,
          privateKey,
          urlEndpoint,
        });

        const uploadResult = await new Promise((resolve, reject) => {
          imagekit.upload(
            {
              file: buffer, // buffer supported by node imagekit sdk
              fileName: file.name || `upload_${Date.now()}.jpg`,
              folder: '/mehendi-classes',
            },
            (error, result) => {
              if (error) reject(error);
              else resolve(result);
            }
          );
        });

        return NextResponse.json({
          success: true,
          url: uploadResult.url,
          fileId: uploadResult.fileId,
          provider: 'imagekit',
        });
      } catch (ikError) {
        console.warn('ImageKit upload error, falling back to local storage:', ikError.message);
      }
    }

    // Fallback: Save file to public/uploads directory
    const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    const sanitizedFileName = `${Date.now()}-${(file.name || 'image.jpg').replace(/[^a-zA-Z0-9.-]/g, '_')}`;
    const filePath = path.join(uploadsDir, sanitizedFileName);

    fs.writeFileSync(filePath, buffer);

    const localUrl = `/uploads/${sanitizedFileName}`;

    return NextResponse.json({
      success: true,
      url: localUrl,
      provider: 'local',
      message: publicKey && privateKey ? 'Uploaded locally (ImageKit fallback)' : 'Uploaded locally. Configure ImageKit keys in .env.local for Cloud CDN hosting.'
    });
  } catch (error) {
    console.error('Upload API Error:', error);
    return NextResponse.json({ error: error.message || 'File upload failed' }, { status: 500 });
  }
}
