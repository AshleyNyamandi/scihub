import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import { User } from '../models/User.js';
import { sendVerificationEmail } from '../utils/sendEmail.js';
import { sendAuthCookiesAndResponse } from '../utils/utils.js';
import { CLIENT_URL, JWT_REFRESH_SECRET, JWT_SECRET, NODE_ENV } from '../config/env.js';

// @desc    Register user
export const registerUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password, role, enrolledSubjects, bio } = req.body;

    if (!name || !email || !password) {
      res.status(400).json({ message: 'Please provide all required fields' });
      return;
    }

    const normalizedEmail = String(email).toLowerCase().trim();
    const userExists = await User.findOne({ email: normalizedEmail });
    if (userExists) {
      res.status(400).json({ message: 'User already exists with this email' });
      return;
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const verificationToken = crypto.randomBytes(32).toString('hex');
    const verificationExpires = new Date(Date.now() + 24 * 60 * 60 * 1000);

    const userRole = role === 'admin' ? 'student' : (role || 'student');

    const user = await User.create({
      name: String(name).trim(),
      email: normalizedEmail,
      passwordHash,
      role: userRole,
      enrolledSubjects: enrolledSubjects || [],
      bio: bio || '',
      emailVerificationToken: verificationToken,
      emailVerificationExpires: verificationExpires,
      isVerified: false,
    });

    const verificationUrl = `${CLIENT_URL}/verify-email?token=${verificationToken}`;

    try {
      await sendVerificationEmail(user.email, verificationUrl);
    } catch (emailError) {
      console.error('Email sending failed:', emailError);
    }

    res.status(201).json({
      success: true,
      message: 'Registration successful! Please check your email to verify your account.',
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error during registration', error: (error as Error).message });
  }
};

// @desc    Verify Email
export const verifyEmail = async (req: Request, res: Response): Promise<void> => {
  try {
    const { token } = req.body;

    if (!token || typeof token !== 'string') {
      res.status(400).json({ message: 'Verification token is required' });
      return;
    }

    const user = await User.findOne({
      emailVerificationToken: token,
      emailVerificationExpires: { $gt: Date.now() },
    });

    if (!user) {
      res.status(400).json({ message: 'Invalid or expired verification token' });
      return;
    }

    user.isVerified = true;
    user.emailVerificationToken = undefined;
    user.emailVerificationExpires = undefined;
    await user.save();

    res.status(200).json({ success: true, message: 'Email verified successfully. You can now log in.' });
  } catch (error) {
    res.status(500).json({ message: 'Server error during verification', error: (error as Error).message });
  }
};

// @desc    Login user
export const loginUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ message: 'Please provide email and password' });
      return;
    }

    const user = await User.findOne({ email: String(email).toLowerCase().trim() });
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      res.status(401).json({ message: 'Invalid email or password' });
      return;
    }

    if (!user.isVerified) {
      res.status(403).json({ message: 'Please verify your email address before logging in.' });
      return;
    }

    await sendAuthCookiesAndResponse(user, 200, res, 'Logged in successfully');
  } catch (error) {
    res.status(500).json({ message: 'Server error during login', error: (error as Error).message });
  }
};

// @desc    Refresh Access Token using Refresh Token Cookie (without rotating refreshToken on every call)
export const refreshAccessToken = async (req: Request, res: Response): Promise<void> => {
  try {
    const refreshToken = req.cookies?.refreshToken;
    if (!refreshToken) {
      res.status(401).json({ message: 'Refresh token not found in cookies' });
      return;
    }

    const decoded = jwt.verify(refreshToken, JWT_REFRESH_SECRET as string) as {
      userId?: string;
      id?: string;
    };
    const userId = decoded.userId || decoded.id;

    const user = await User.findById(userId);
    if (!user || user.refreshToken !== refreshToken) {
      res.status(401).json({ message: 'Invalid or expired refresh token' });
      return;
    }

    const isProduction = NODE_ENV === 'production';

    // Matches protect middleware's JwtPayload: { userId, role, email }
    const newAccessToken = jwt.sign(
      {
        userId: user._id.toString(),
        role: user.role,
        email: user.email,
      },
      JWT_SECRET as string,
      { expiresIn: '15m' }
    );

    res
      .cookie('accessToken', newAccessToken, {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? 'none' : 'lax',
        maxAge: 15 * 60 * 1000,
      })
      .status(200)
      .json({
        success: true,
        message: 'Token refreshed',
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          enrolledSubjects: user.enrolledSubjects,
          bio: user.bio,
        },
      });
  } catch (error) {
    res.status(401).json({ message: 'Token refresh failed', error: (error as Error).message });
  }
};

// @desc    Logout user (Clear both cookies and remove refresh token from DB)
export const logoutUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const refreshToken = req.cookies?.refreshToken;
    if (refreshToken) {
      const user = await User.findOne({ refreshToken });
      if (user) {
        user.refreshToken = undefined;
        await user.save();
      }
    }

    const isProduction = NODE_ENV === 'production';
    const clearOptions = {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? ('none' as const) : ('lax' as const),
    };

    res
      .clearCookie('accessToken', clearOptions)
      .clearCookie('refreshToken', clearOptions)
      .status(200)
      .json({ success: true, message: 'Logged out successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error during logout', error: (error as Error).message });
  }
};

// @desc    Get current user profile
export const getMe = async (req: Request, res: Response): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ message: 'Not authorized' });
      return;
    }

    const user = await User.findById(req.user.userId).select('-passwordHash -refreshToken');
    if (!user) {
      res.status(404).json({ message: 'User not found' });
      return;
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: (error as Error).message });
  }
};