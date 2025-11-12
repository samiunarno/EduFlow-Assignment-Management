import { Router } from 'express';
import { 
  getUsers, 
  getPendingUsers, 
  approveUser, 
  updateUserRole, 
  deleteUser 
} from '../controllers/userController.js';
import { auth } from '../middleware/auth.js';
import { requireRole } from '../middleware/role.js';

const router = Router();

router.use(auth); // All routes require authentication
router.use(requireRole('admin')); // All routes require admin role

router.get('/', getUsers);
router.get('/pending', getPendingUsers);
router.post('/:id/approve', approveUser);
router.patch('/:id/role', updateUserRole);
router.delete('/:id', deleteUser);

export default router;