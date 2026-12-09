import express from '../../../backend/node_modules/express/index.js';
import { requireAuth } from '../../../backend/src/middleware/authMiddleware.js';
import {
  listCtfChallenges,
  submitCtfFlag,
  unlockCtfHint,
  downloadCtfFile,
  getCtfLeaderboard,
} from '../controllers/ctfController.js';

const router = express.Router();

router.use(requireAuth);

router.get('/challenges', listCtfChallenges);
router.post('/challenges/:challengeId/submit', submitCtfFlag);
router.post('/challenges/:challengeId/hints/:hintId', unlockCtfHint);
router.get('/challenges/:challengeId/files/:fileName', downloadCtfFile);
router.get('/leaderboard', getCtfLeaderboard);

export default router;
