import { Router } from 'express';
import { 
  getAdminStats,
  getMonitorStats,
  getStudentStats
} from '../controllers/submissionController.js';
import { auth } from '../middleware/auth.js';
import { requireRole } from '../middleware/role.js';

const router = Router();

router.use(auth); // All routes require authentication

// Stats routes
router.get('/admin/overview', requireRole('admin'), getAdminStats);
router.get('/monitor/overview', requireRole('monitor'), getMonitorStats);
router.get('/student/overview', requireRole('student'), getStudentStats);

export default router;