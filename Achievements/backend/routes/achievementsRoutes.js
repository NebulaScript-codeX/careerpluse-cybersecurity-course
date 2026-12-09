import express from '../../../backend/node_modules/express/index.js';
import { requireAuth } from '../../../backend/src/middleware/authMiddleware.js';
import { getStudentAchievements } from '../controllers/achievementsController.js';

const router = express.Router();
router.use(requireAuth);

router.get('/', getStudentAchievements);

export default router;
