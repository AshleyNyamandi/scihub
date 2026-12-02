import { Router } from 'express';

import { protect, authorizeRoles } from '../middlewares/auth.js';
import { upload } from '../middlewares/upload.js';
import { deleteResource, getResourceById, getResources, uploadResource } from '../controllers/resource.controller.js';

const router = Router();

router.get('/', getResources);
router.get('/:id', getResourceById);

// Teachers and admins can upload and delete resources
router.post(
  '/',
  protect,
  authorizeRoles('teacher', 'admin'),
  upload.single('file'),
  uploadResource
);

router.delete(
  '/:id',
  protect,
  authorizeRoles('teacher', 'admin'),
  deleteResource
);

export default router;