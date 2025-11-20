import { Router } from 'express';

// The order is important... keep it like that or theres gonna be 351354 errors lol
import { 
    createGame,
    getGames,
    getGame,
    updateGame, 
    deleteGame 
} from '../controllers/games.controller.js';

const router = Router();

// 1. Create a new game
router.post('/juegos', createGame);

// 2. Get all games
router.get('/juegos', getGames);

// 3. Get a game by ID
router.get('/juegos/:id', getGame);

// 4. Update a game by ID
router.put('/juegos/:id', updateGame);

// 5. Delete a game by ID
router.delete('/juegos/:id', deleteGame);

export default router;