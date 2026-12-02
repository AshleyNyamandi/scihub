import { Request, Response } from 'express';
import { User } from '../models/User.js';
import { Resource } from '../models/Resource.js';
import { Booking } from '../models/Booking.js';

// @desc    Get core platform analytics for the admin dashboard
// @route   GET /api/admin/analytics
export const getAdminAnalytics = async (_req: Request, res: Response): Promise<void> => {
  try {
    const totalStudents = await User.countDocuments({ role: 'student' });
    const totalTeachers = await User.countDocuments({ role: 'teacher' });
    const totalAdmins = await User.countDocuments({ role: 'admin' });
    
    const totalResources = await Resource.countDocuments();
    const totalBookings = await Booking.countDocuments();

    // Count resources by subject
    const resourcesBySubject = await Resource.aggregate([
      { $group: { _id: '$subject', count: { $sum: 1 } } }
    ]);

    // Count bookings by status
    const bookingsByStatus = await Booking.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    res.status(200).json({
      success: true,
      data: {
        users: {
          students: totalStudents,
          teachers: totalTeachers,
          admins: totalAdmins,
          total: totalStudents + totalTeachers + totalAdmins,
        },
        resources: {
          total: totalResources,
          bySubject: resourcesBySubject,
        },
        bookings: {
          total: totalBookings,
          byStatus: bookingsByStatus,
        },
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error while fetching analytics', error: (error as Error).message });
  }
};

// @desc    Get all users on the platform
// @route   GET /api/admin/users
export const getAllUsers = async (req: Request, res: Response): Promise<void> => {
  try {
    const { role, search } = req.query;
    const filter: Record<string, any> = {};

    if (role) filter.role = role;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const users = await User.find(filter)
      .select('-passwordHash -refreshToken')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error while fetching users', error: (error as Error).message });
  }
};

// @desc    Update a user's role (e.g., promote student to teacher)
// @route   PUT /api/admin/users/:id/role
export const updateUserRole = async (req: Request, res: Response): Promise<void> => {
  try {
    const { role } = req.body;

    if (!['student', 'teacher', 'admin'].includes(role)) {
      res.status(400).json({ message: 'Invalid role specified' });
      return;
    }

    const user = await User.findById(req.params.id);
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    user.role = role;
    await user.save();

    res.status(200).json({
      success: true,
      message: `User role updated to ${role} successfully`,
      data: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error while updating user role', error: (error as Error).message });
  }
};

// @desc    Delete a user account
// @route   DELETE /api/admin/users/:id
export const deleteUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    // Prevent admin from deleting themselves
    if (user._id.toString() === req.user?.userId) {
      res.status(400).json({ message: 'You cannot delete your own admin account' });
      return;
    }

    await user.deleteOne();

    res.status(200).json({ success: true, message: 'User deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error while deleting user', error: (error as Error).message });
  }
};