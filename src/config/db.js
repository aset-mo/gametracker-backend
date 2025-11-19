// more reliable >< 
import mongoose from 'mongoose';

export const connectDB = async () => {
  try {
    // Connect to MongoDB using the connection string from environment variables
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('>>> Base de datos conectada exitosamente');
  } catch (error) {
    console.error('Error al conectar a la base de datos:', error);
    process.exit(1); // Exit process with failure
  }
};