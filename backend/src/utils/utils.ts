import type { Response } from 'express';
import jwt from 'jsonwebtoken';
import { JWT_REFRESH_SECRET, JWT_SECRET, NODE_ENV } from '../config/env.js';


export const generateAccessToken = (userId: string, role: string, email: string): string => {

  return jwt.sign({ userId, role, email }, JWT_SECRET as string, { expiresIn: '15m' });
};

export const generateRefreshToken = (userId: string): string => {
  return jwt.sign({ userId }, JWT_REFRESH_SECRET as string, { expiresIn: '7d' });
};

// Helper to set both cookies
export const sendAuthCookiesAndResponse = async (user: any, statusCode: number, res: Response, customMessage? :string) => {
  const accessToken = generateAccessToken(user._id.toString(), user.role, user.email);
  const refreshToken = generateRefreshToken(user._id.toString());

  user.refreshToken = refreshToken;
  await user.save();

  const isProduction = NODE_ENV === 'production';
  const cookieOptions = {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? ('none' as const) : ('lax' as const),
  };

  res
    .status(statusCode)
    .cookie('accessToken', accessToken, {
      ...cookieOptions,
      maxAge: 15 * 60 * 1000, // 15 minutes
    })
    .cookie('refreshToken', refreshToken, {
      ...cookieOptions,
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    })
    .json({
      success: true,
      message: customMessage || 'Authenticated successfully',
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isVerified: user.isVerified,
      },
    });
};

