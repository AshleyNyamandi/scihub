import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { UserRole } from '../models/User.js';
import { JWT_SECRET } from '../config/env.js';

interface JwtPayload {
  userId: string;
  role: UserRole;
  email: string;
}

export const protect = (req: Request, res: Response, next: NextFunction): void => {
  let token;

  // Read accessToken from HTTP-only cookies
  if (req.cookies && req.cookies.accessToken) {
    token = req.cookies.accessToken;
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, no access token cookie' });
    return;
  }

  try {
    const secret = JWT_SECRET as string;
    const decoded = jwt.verify(token, secret) as JwtPayload;
    req.user = decoded;
    return next();
  } catch (error) {
    res.status(401).json({ message: 'Not authorized, token failed or expired' });
    return;
  }
};

export const authorizeRoles = (...allowedRoles: UserRole[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      res.status(403).json({ message: 'Access denied: insufficient permissions' });
      return;
    }
    next();
  };
};