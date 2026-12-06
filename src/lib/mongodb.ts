import mongoose from "mongoose";

interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  var __dailyStaffMongoose: MongooseCache | undefined;
}

const cached: MongooseCache = globalThis.__dailyStaffMongoose ?? {
  conn: null,
  promise: null,
};

if (!globalThis.__dailyStaffMongoose) {
  globalThis.__dailyStaffMongoose = cached;
}

export async function connectDB(): Promise<typeof mongoose> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI environment variable is not configured.");
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(uri, {
        bufferCommands: false,
        serverSelectionTimeoutMS: 5000,
      })
      .catch((err) => {
        cached.promise = null;
        throw err;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

export async function tryConnectDB(): Promise<typeof mongoose | null> {
  if (!process.env.MONGODB_URI) {
    return null;
  }
  try {
    return await connectDB();
  } catch {
    return null;
  }
}
