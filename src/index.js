import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import gamesRoutes from './routes/gameRoutes.js';
import reviewsRoutes from './routes/reviewRoutes.js';

// --- Initial settings ---
const app = express();
const PORT = process.env.PORT || 4000;

// --- Connect to BD ---
connectDB();

// --- MIDDLEWARES ---
app.use(cors());
app.use(express.json());

// --- Use api routes ---
app.use('/api', gamesRoutes);
app.use('/api', reviewsRoutes);

// --- Test route ---
app.get('/', (req, res) => {
  res.json({ message: 'Bienvenido a la API de GameTracker' });
});

// --- Start server ---
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});