import { Schema, model, Document, Types } from 'mongoose';

export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';
export type Subject = 'Mathematics' | 'Physics' | 'Chemistry' | 'Computer Science';

export interface IBooking extends Document {
  studentId: Types.ObjectId;
  teacherId: Types.ObjectId;
  subject: Subject;
  scheduledAt: Date;
  durationMinutes: number;
  status: BookingStatus;
  meetingLink?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const bookingSchema = new Schema<IBooking>(
  {
    studentId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    teacherId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    subject: { 
      type: String, 
      enum: ['Mathematics', 'Physics', 'Chemistry', 'Computer Science'], 
      required: true 
    },
    scheduledAt: { type: Date, required: true },
    durationMinutes: { type: Number, default: 60 },
    status: { 
      type: String, 
      enum: ['pending', 'confirmed', 'completed', 'cancelled'], 
      default: 'pending' 
    },
    meetingLink: { type: String },
    notes: { type: String },
  },
  { timestamps: true }
);

export const Booking = model<IBooking>('Booking', bookingSchema);