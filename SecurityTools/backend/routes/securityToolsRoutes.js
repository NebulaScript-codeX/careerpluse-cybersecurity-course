import express from '../../../backend/node_modules/express/index.js';
import { requireAuth } from '../../../backend/src/middleware/authMiddleware.js';
import {
  dnsLookup,
  getActivity,
  recordUsage,
  toggleFavorite,
  completeExercise,
} from '../controllers/securityToolsController.js';

const router = express.Router();
router.use(requireAuth);

router.get('/dns', dnsLookup);
router.get('/activity', getActivity);
router.post('/activity/use', recordUsage);
router.post('/activity/favorite', toggleFavorite);
router.post('/exercises/:exerciseId/complete', completeExercise);

export default router;
