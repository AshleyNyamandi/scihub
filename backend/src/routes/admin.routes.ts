import { Router } from 'express';

import { protect, authorizeRoles } from '../middlewares/auth.js';
import { deleteUser, getAdminAnalytics, getAllUsers, updateUserRole } from '../controllers/admin.controller.js';

const router = Router();

// Enforce authentication & admin role for all routes in this file
router.use(protect, authorizeRoles('admin'));

router.get('/analytics', getAdminAnalytics);
router.get('/users', getAllUsers);
router.put('/users/:id/role', updateUserRole);
router.delete('/users/:id', deleteUser);

export default router;