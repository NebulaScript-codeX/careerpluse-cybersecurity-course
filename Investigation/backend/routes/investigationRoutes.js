import express from '../../../backend/node_modules/express/index.js';
const { Router } = express;
import { requireAuth } from '../../../backend/src/middleware/authMiddleware.js';
import {
  getDashboardStats,
  getCaseDetails,
  startOrResumeCase,
  getEvidence,
  markEvidence,
  getLogs,
  getIpIntel,
  getTimeline,
  getNotes,
  createNote,
  updateNote,
  deleteNote,
  submitFindings,
  getReport,
} from '../controllers/investigationController.js';

const router = Router();

router.use(requireAuth);

router.get('/dashboard', getDashboardStats);
router.get('/cases/:caseId', getCaseDetails);
router.post('/cases/:caseId/start', startOrResumeCase);

router.get('/cases/:caseId/evidence', getEvidence);
router.patch('/cases/:caseId/evidence/:evidenceId', markEvidence);

router.get('/cases/:caseId/logs', getLogs);
router.get('/cases/:caseId/ip-intel', getIpIntel);
router.get('/cases/:caseId/timeline', getTimeline);

router.get('/cases/:caseId/notes', getNotes);
router.post('/cases/:caseId/notes', createNote);
router.put('/cases/:caseId/notes/:noteId', updateNote);
router.delete('/cases/:caseId/notes/:noteId', deleteNote);

router.post('/cases/:caseId/submit', submitFindings);
router.get('/cases/:caseId/report', getReport);

export default router;
