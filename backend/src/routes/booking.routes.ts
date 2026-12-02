import { Router } from 'express';

import { protect, authorizeRoles } from '../middlewares/auth.js';
import { createBooking, getBookings, getTutors, updateBookingStatus } from '../controllers/booking.controller.js';

const router = Router();

// All booking routes require authentication
router.use(protect);

router.route('/')
  .get(getBookings)
  .post(authorizeRoles('student', 'admin'), createBooking);

router.get('/tutors', getTutors)

router.route('/:id')
  .put(updateBookingStatus);

export default router;