import express from '../../../backend/node_modules/express/index.js';
import { requireAuth } from '../../../backend/src/middleware/authMiddleware.js';
import { getLeaderboard } from '../controllers/leaderboardController.js';

const router = express.Router();
router.use(requireAuth);

router.get('/', getLeaderboard);

export default router;
