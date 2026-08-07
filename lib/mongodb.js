import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/mehendi_studio';

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null, lastFailed: 0 };
}

async function connectToDatabase() {
  if (cached.conn) {
    return cached.conn;
  }

  // Fast-fail if DB failed connection within last 15 seconds to prevent hanging HTTP requests when MongoDB is offline
  if (Date.now() - cached.lastFailed < 15000) {
    throw new Error('MongoDB offline fast-fail fallback');
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
      serverSelectionTimeoutMS: 1500, // 1.5s fast timeout
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongooseInstance) => {
      cached.lastFailed = 0;
      return mongooseInstance;
    }).catch(err => {
      cached.promise = null;
      cached.lastFailed = Date.now();
      console.warn('MongoDB Connection (offline/fallback mode active):', err.message);
      throw err;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    cached.lastFailed = Date.now();
    throw e;
  }

  return cached.conn;
}

export default connectToDatabase;
