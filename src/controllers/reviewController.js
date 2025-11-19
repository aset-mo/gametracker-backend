import mongoose from "mongoose";

// Review schema and model
// Fields use English names internally. We accept Spanish keys in requests
// but store using English field names for consistency.

const Review = mongoose.models.Review || mongoose.model("Review", new mongoose.Schema({
  
  gameId: { type: mongoose.Schema.Types.ObjectId, ref: "Game", required: true }, // Reference to Game
  text: { type: String, required: true, maxlength: 500 }, // Review text (Max 500 characters)
  score: { type: Number, required: true, min: 1, max: 5 }, // Rating 1-5
  author: { type: String, required: false }, // Optional author name
  hoursPlayed: { type: Number, required: false, min: 0 }, // Optional hours played
  difficulty: { type: String, enum: ["Easy", "Medium", "Hard"], required: false }, // Optional difficulty
}, { timestamps: true })); // Automatically manage createdAt and updatedAt


// Controller logic

//[Get] all reviews
export const getReviews = async (req, res) => {
  try {
    // Limit to 50 rveiews for performance
    const reviews = await Review.find().limit(50);
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// [Get] reviews by ID]
export const getReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) return res.status(404).json({ message: "Reseña no encontrada" });
    res.json(review);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// [Get] revuews by game ID]
export const getReviewsByGame = async (req, res) => {
  try {
    // Find reviews by game id. Accept either 'gameId' (English route)
    // or 'juegoId' (Spanish alias route) in params for compatibility.
    const gameId = req.params.gameId || req.params.juegoId;
    if (!gameId) return res.status(400).json({ message: "Missing game id" });
    const reviews = await Review.find({ gameId });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Eliminar reseña
exports.deleteReview = async (req, res) => {
  try {
    await Review.findByIdAndDelete(req.params.id);
    res.json({ message: "Reseña eliminada" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Post] create a new review
export const createReview = async (req, res) => {
  try {
      // Map Spanish keys to English field names
      const payload = { ...req.body };
      if (payload.textoReseña !== undefined) payload.text = payload.textoReseña;
      if (payload.puntuacion !== undefined) payload.score = payload.puntuacion;
      if (payload.horasJugadas !== undefined) payload.hoursPlayed = payload.horasJugadas;
      if (payload.dificultad !== undefined) payload.difficulty = payload.dificultad;
      if (payload.juegoId !== undefined) payload.gameId = payload.juegoId;
    
        // Create a Review using the normalized payload
        const newReview = new Review(payload);

        // Why does this fails so much im gonna kms
        const savedReview = await newReview.save();

        // If successful, return 201 with the saved review
        res.status(201).json(savedReview);
    } catch (error) {
        console.error("❌ ERROR AL GUARDAR RESEÑA EN BD:", error);

        // Error 400 if validation error
        if (error.name === 'ValidationError') {
            return res.status(400).json({ message: error.message });
        }

        // Error 500 if server error
        res.status(500).json({ message: 'Error del servidor al guardar la reseña.' });
    }
};

// [PUT] update an existing review
export const updateReview = async (req, res) => {
    try {
        // Normalize Spanish request body fields to English model fields
        const payload = { ...req.body };
        if (payload.textoReseña !== undefined) payload.text = payload.textoReseña;
        if (payload.puntuacion !== undefined) payload.score = payload.puntuacion;
        if (payload.horasJugadas !== undefined) payload.hoursPlayed = payload.horasJugadas;
        if (payload.dificultad !== undefined) payload.difficulty = payload.dificultad;

        const updatedReview = await Review.findByIdAndUpdate(
            req.params.id,
            payload,
            { new: true }
        );
        if (!updatedReview) return res.status(404).json({ message: 'Reseña no encontrada' });
        res.json(updatedReview);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// [DELETE] a review
export const deleteReview = async (req, res) => {
    try {
        const deletedReview = await Review.findByIdAndDelete(req.params.id);
        if (!deletedReview) return res.status(404).json({ message: 'Reseña no encontrada' });
        res.status(204).json();
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};