// more reliable >< 
import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    // Prefer environment variable, otherwise use a sensible local development fallback
    const uri = process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/gametracker';

    // Log which source is being used (don't log the full URI in production)
    if (!process.env.MONGODB_URI && !process.env.MONGO_URI) {
      console.warn('MONGODB_URI not set — using local fallback MongoDB at', uri);
    }

    await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('>>> Base de datos conectada exitosamente');
  } catch (error) {
    console.error('Error al conectar a la base de datos:', error);
    process.exit(1); // Exit process with failure
  }
};