import mongoose from 'mongoose';

// Game schema and model (permissive defaults to avoid validation errors)
// Fields use English/Spanish mixed names to match the frontend currently in use.

const Game = mongoose.models.Game || mongoose.model('Game', new mongoose.Schema({
    // Fields sent by the frontend
    titulo: { type: String, required: true }, // Title (required)
    plataforma: { type: String, required: false }, // Platform
    genero: { type: String, required: false }, // Genre
    imagenPortada: { type: String, required: false }, // Cover image URL
    puntuacion: { type: Number, default: 0, required: false, min: 0, max: 5 }, // Score 0-5
    completado: { type: Boolean, default: false, required: false }, // Completed flag

}, { timestamps: true }));

// Controller logic

// [Get] all games
export const getGames = async (req, res) => {
  try {
    const games = await Game.find();
    res.json(games);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// [Get] a single game by ID
export const getGame = async (req, res) => {
    try {
        const game = await Game.findById(req.params.id);
        if (!game) return res.status(404).json({ message: 'Juego no encontrado' });
        res.json(game);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

    // [Post] create a new game
export const createGame = async (req, res) => {
  try {
    console.log("Datos recibidos para crear:", req.body); // Debug log
    
    const newGame = new Game(req.body);
    const savedGame = await newGame.save();
    res.status(201).json(savedGame);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// [Put] update an existing game
export const updateGame = async (req, res) => {
  try {
    const updatedGame = await Game.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true } // Return the updated document
    );
    if (!updatedGame) return res.status(404).json({ message: "Juego no encontrado" });
    res.json(updatedGame);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// [Delete] a game
export const deleteGame = async (req, res) => {
  try {
    const deletedGame = await Game.findByIdAndDelete(req.params.id);
    if (!deletedGame) return res.status(404).json({ message: "Juego no encontrado" });
    res.json({ message: "Juego eliminado exitosamente" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};