import { Router } from 'express';

// Again!! Order. Important. Dont mess it up pls
import {
    getReviews,
    getReview,
    createReview,
    updateReview,
    deleteReview,
    getReviewsByGame
} from '../controllers/reviewController.js';

const router = Router();

// General review routes
router.get('/reviews', getReviews);
router.get('/reviews/:id', getReview);
router.post('/reviews', createReview);
router.put('/reviews/:id', updateReview);
router.delete('/reviews/:id', deleteReview);

// Specific route to get reviews by game ID
router.get('/reviews/game/:gameId', getReviewsByGame);

// Spanish alias routes: provide '/reseñas' endpoints for Spanish clients.
// They reuse the same controllers and perform identical behavior.
router.get('/reseñas', getReviews);
router.get('/reseñas/:id', getReview);
router.post('/reseñas', createReview);
router.put('/reseñas/:id', updateReview);
router.delete('/reseñas/:id', deleteReview);
router.get('/reseñas/juego/:juegoId', getReviewsByGame);

export default router;
