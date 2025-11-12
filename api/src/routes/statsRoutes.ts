import type { Router } from 'express';
import { 
  getAdminStats,
  getMonitorStats,
  getStudentStats
} from '../controllers/submissionController.ts';
import { auth } from '../middleware/auth.ts';
import { requireRole } from '../middleware/role.ts';

const router = Router();

router.use(auth); // All routes require authentication

// Stats routes
router.get('/admin/overview', requireRole('admin'), getAdminStats);
router.get('/monitor/overview', requireRole('monitor'), getMonitorStats);
router.get('/student/overview', requireRole('student'), getStudentStats);

export default router;