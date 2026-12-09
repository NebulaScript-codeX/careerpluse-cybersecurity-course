import express from '../../../backend/node_modules/express/index.js';
import { requireAuth } from '../../../backend/src/middleware/authMiddleware.js';
import {
  getProjectsHub,
  getProjectDetail,
  startProject,
  updateTaskStatus,
  addEvidence,
  deleteEvidence,
  addNote,
  deleteNote,
  saveReport,
  submitProject,
  getMyPortfolio,
  updatePortfolioVisibility,
} from '../controllers/projectsController.js';

const router = express.Router();
router.use(requireAuth);

router.get('/hub', getProjectsHub);
router.get('/portfolio/me', getMyPortfolio);
router.get('/:projectId', getProjectDetail);
router.post('/:projectId/start', startProject);
router.patch('/:projectId/tasks/:taskId', updateTaskStatus);
router.post('/:projectId/evidence', addEvidence);
router.delete('/:projectId/evidence/:evidenceId', deleteEvidence);
router.post('/:projectId/notes', addNote);
router.delete('/:projectId/notes/:noteId', deleteNote);
router.put('/:projectId/report', saveReport);
router.post('/:projectId/submit', submitProject);
router.patch('/:projectId/portfolio-visibility', updatePortfolioVisibility);

export default router;
