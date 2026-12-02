import { Request, Response } from 'express';
import { Booking } from '../models/Booking.js';
import { User } from '../models/User.js';

// @desc    Create a new tutor booking session
// @route   POST /api/bookings
export const createBooking = async (req: Request, res: Response): Promise<void> => {
  try {
    const { teacherId, subject, scheduledAt, durationMinutes, notes } = req.body;

    if (!teacherId || !subject || !scheduledAt) {
      res.status(400).json({ message: 'Please provide teacherId, subject, and scheduled date/time' });
      return;
    }

    // Verify that the selected teacher exists and has the 'teacher' role
    const teacher = await User.findOne({ _id: teacherId, role: 'teacher' });
    if (!teacher) {
      res.status(404).json({ message: 'Selected tutor not found or is not a registered teacher' });
      return;
    }

    const booking = await Booking.create({
      studentId: req.user?.userId,
      teacherId,
      subject,
      scheduledAt: new Date(scheduledAt),
      durationMinutes: durationMinutes ? Number(durationMinutes) : 60,
      notes: notes || '',
      status: 'pending',
    });

    res.status(201).json({
      success: true,
      message: 'Booking request created successfully',
      data: booking,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error while creating booking', error: (error as Error).message });
  }
};

// @desc    Get bookings for current user (Students see their bookings, Teachers see assigned sessions, Admins see all)
// @route   GET /api/bookings
export const getBookings = async (req: Request, res: Response): Promise<void> => {
  try {
    const userRole = req.user?.role;
    const userId = req.user?.userId;
    let filter: Record<string, any> = {};

    if (userRole === 'student') {
      filter.studentId = userId;
    } else if (userRole === 'teacher') {
      filter.teacherId = userId;
    }
    // Admins see all bookings by default (empty filter)

    const bookings = await Booking.find(filter)
      .populate('studentId', 'name email')
      .populate('teacherId', 'name email bio')
      .sort({ scheduledAt: 1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error while fetching bookings', error: (error as Error).message });
  }
};

// @desc    Update booking status (Confirm, Complete, Cancel) & add meeting link
// @route   PUT /api/bookings/:id
export const updateBookingStatus = async (req: Request, res: Response): Promise<void> => {
  try {
    const { status, meetingLink, notes } = req.body;
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      res.status(404).json({ message: 'Booking not found' });
      return;
    }

    // Check authorization: Admin, assigned teacher, or booking student can update
    const userId = req.user?.userId;
    const userRole = req.user?.role;

    const isAuthorized = 
      userRole === 'admin' || 
      booking.teacherId.toString() === userId || 
      booking.studentId.toString() === userId;

    if (!isAuthorized) {
      res.status(403).json({ message: 'Not authorized to update this booking' });
      return;
    }

    if (status) booking.status = status;
    if (meetingLink !== undefined) booking.meetingLink = meetingLink;
    if (notes !== undefined) booking.notes = notes;

    await booking.save();

    res.status(200).json({
      success: true,
      message: 'Booking updated successfully',
      data: booking,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error while updating booking', error: (error as Error).message });
  }
};

export const getTutors = async (_req: Request, res: Response): Promise<void> => {
  try {
    const tutors = await User.find({ role: 'teacher', isVerified: true })
      .select('name email bio enrolledSubjects');
    res.status(200).json({ success: true, data: tutors });
  } catch (error) {
    res.status(500).json({ message: 'Server error fetching tutors', error: (error as Error).message });
  }
};