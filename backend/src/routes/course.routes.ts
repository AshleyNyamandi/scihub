// src/routes/courseRoutes.ts
import { Router } from 'express';
import {
  getCourses,
  getCourseById,
  createCourse,
  submitQuizAttempt,
} from '../controllers/course.controller.js';
import { protect, authorizeRoles } from '../middlewares/auth.js';

const router = Router();

// Public course catalog listing
router.get('/', getCourses);

// Protected self-paced lessons & MCQ attempts
router.get('/:id', protect, getCourseById);
router.post('/:id/submit', protect, submitQuizAttempt);

// Teachers & Admins can author courses
router.post('/', protect, authorizeRoles('teacher', 'admin'), createCourse);

export default router;