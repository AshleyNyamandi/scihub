import { Router } from 'express';
import { protect } from '../middlewares/auth.js';
import { getMe, loginUser, logoutUser, refreshAccessToken, registerUser, verifyEmail } from '../controllers/auth.controller.js';

const router = Router();

// Public routes
router.post('/register', registerUser);
router.post('/verify-email', verifyEmail);
router.post('/login', loginUser);
router.post('/refresh-token', refreshAccessToken);
router.post('/logout', logoutUser);

// Protected routes
router.get('/me', protect, getMe);

export default router;