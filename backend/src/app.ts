import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { rateLimit } from 'express-rate-limit';
import cookieParser from 'cookie-parser';


import { CLIENT_URL } from './config/env.js';
import bookingRoutes from "./routes/booking.routes.js"
import adminRoutes from "./routes/admin.routes.js"
import authRoutes from "./routes/auth.routes.js"
import resourceRoutes from "./routes/resource.routes.js"
import courseRoutes from "./routes/course.routes.js"


const app: Application = express();

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 100, // Limit each IP to 100 requests per window
  standardHeaders: 'draft-8', // Return rate limit info in the `RateLimit` header
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
  message: { error: 'Too many requests, please try again later.' },
});

// Apply the rate limiting middleware to all requests
app.use(limiter)
app.use(helmet());
app.use(
  cors({
    origin: CLIENT_URL,
    credentials: true, 
  })
);
app.use(morgan('dev'));

app.use(express.json());
app.use(express.urlencoded({ extended: true })); 
app.use(cookieParser());


app.get('/api/v1/health', (_req: Request, res: Response) => {
  res.status(200).json({ status: 'OK', message: 'SCILAND Land API is running' });
});

app.use('/api/v1/bookings', bookingRoutes);
app.use('/api/v1/admin', adminRoutes)
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/resources', resourceRoutes)
app.use('/api/v1/courses', courseRoutes);

export default app;