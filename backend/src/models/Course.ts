// src/models/Course.ts
import mongoose, { Document, Schema } from 'mongoose';

export interface IMcqQuestion {
  questionText: string;
  options: string[];        // e.g., ["A", "B", "C", "D"]
  correctOptionIndex: number;
  explanation?: string;
}

export interface ILesson {
  title: string;
  content: string;          // Markdown or rich text explanation
  resourceUrl?: string;     // Optional Supabase PDF/video link
  order: number;
}

export interface ICourse extends Document {
  title: string;
  description: string;
  subject: 'Mathematics' | 'Physics' | 'Chemistry' | 'Computer Science';
  level: 'O-Level' | 'A-Level';
  lessons: ILesson[];
  questions: IMcqQuestion[];
  createdBy: mongoose.Types.ObjectId;
  isPublished: boolean;
}

const courseSchema = new Schema<ICourse>(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    subject: {
      type: String,
      enum: ['Mathematics', 'Physics', 'Chemistry', 'Computer Science'],
      required: true,
    },
    level: {
      type: String,
      enum: ['O-Level', 'A-Level'],
      required: true,
    },
    lessons: [
      {
        title: { type: String, required: true },
        content: { type: String, required: true },
        resourceUrl: { type: String },
        order: { type: Number, default: 1 },
      },
    ],
    questions: [
      {
        questionText: { type: String, required: true },
        options: {
          type: [String],
          validate: [(val: string[]) => val.length >= 2, 'At least 2 options required'],
        },
        correctOptionIndex: { type: Number, required: true },
        explanation: { type: String },
      },
    ],
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const Course = mongoose.model<ICourse>('Course', courseSchema);