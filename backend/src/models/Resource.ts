import { Schema, model, Document, Types } from 'mongoose';

export type Subject = 'Mathematics' | 'Physics' | 'Chemistry' | 'Computer Science';
export type AcademicLevel = 'O-Level' | 'A-Level';
export type ResourceType = 'note' | 'past_paper' | 'marking_scheme' | 'revision_question';

export interface IResource extends Document {
  title: string;
  description?: string;
  subject: Subject;
  level: AcademicLevel;
  type: ResourceType;
  year?: number;               
  fileUrl: string;             
  linkedPaperId?: Types.ObjectId;
  uploadedBy: Types.ObjectId;
  downloadsCount: number;
  createdAt: Date;
  updatedAt: Date;
}

const resourceSchema = new Schema<IResource>(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String },
    subject: { 
      type: String, 
      enum: ['Mathematics', 'Physics', 'Chemistry', 'Computer Science'], 
      required: true 
    },
    level: { 
      type: String, 
      enum: ['O-Level', 'A-Level'], 
      required: true 
    },
    type: { 
      type: String, 
      enum: ['note', 'past_paper', 'marking_scheme', 'revision_question'], 
      required: true 
    },
    year: { type: Number },
    fileUrl: { type: String, required: true },
    linkedPaperId: { type: Schema.Types.ObjectId, ref: 'Resource', default: null },
    uploadedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    downloadsCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// Indexes for fast folder navigation: Level -> Subject -> Year -> Type
resourceSchema.index({ level: 1, subject: 1, year: -1, type: 1 });

export const Resource = model<IResource>('Resource', resourceSchema);