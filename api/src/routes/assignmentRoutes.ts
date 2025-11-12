import type { Router } from 'express';
import { 
  createAssignment, 
  getAssignments, 
  getAssignment, 
  updateAssignment, 
  deleteAssignment 
} from '../controllers/assignmentController.ts';
import { 
  submitAssignment, 
  getSubmissions, 
  getMySubmission,
  getAdminStats,
  getMonitorStats,
  getStudentStats
} from '../controllers/submissionController.ts';
import { auth } from '../middleware/auth.ts';
import { requireRole } from '../middleware/role.ts';
import { upload } from '../middleware/upload.ts';

const router = Router();

router.use(auth); // All routes require authentication

// Assignment CRUD
router.post('/', requireRole(['admin', 'monitor']), createAssignment);
router.get('/', getAssignments);
router.get('/:id', getAssignment);
router.put('/:id', requireRole(['admin', 'monitor']), updateAssignment);
router.delete('/:id', requireRole(['admin', 'monitor']), deleteAssignment);

// Submission routes
router.post('/:id/submit', requireRole('student'), upload.single('pdf'), submitAssignment);
router.get('/:id/submissions', requireRole(['admin', 'monitor']), getSubmissions);
router.get('/:id/my-submission', requireRole('student'), getMySubmission);

export default router;