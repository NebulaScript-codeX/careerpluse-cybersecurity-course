import express from '../../../backend/node_modules/express/index.js';
import { requireAuth } from '../../../backend/src/middleware/authMiddleware.js';
import {
  getCareerKitDashboard,
  selectCareerPath,
  updateCertificationStatus,
  saveResume,
  submitMockInterview,
  addJobApplication,
  deleteJobApplication,
  toggleRoadmapStage,
} from '../controllers/careerKitController.js';

const router = express.Router();
router.use(requireAuth);

router.get('/dashboard', getCareerKitDashboard);
router.put('/career-path', selectCareerPath);
router.patch('/certifications/:certId', updateCertificationStatus);
router.put('/resume', saveResume);
router.post('/interview/submit', submitMockInterview);
router.post('/jobs', addJobApplication);
router.delete('/jobs/:appId', deleteJobApplication);
router.post('/roadmap/:stageId/toggle', toggleRoadmapStage);

export default router;
