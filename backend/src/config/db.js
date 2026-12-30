
import mongoose from 'mongoose';

export async function connectDB() {
  const mongoUri =
    process.env.MONGODB_URI ||
    'mongodb://127.0.0.1:27017/photo_sharing_app';

  await mongoose.connect(mongoUri);

  console.log(
    `MongoDB connected: ${mongoose.connection.host}/${mongoose.connection.name}`
  );
}
