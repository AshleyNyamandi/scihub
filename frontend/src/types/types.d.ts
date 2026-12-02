export type UserRole = 'student' | 'teacher' | 'admin';
export type Subject = 'Mathematics' | 'Physics' | 'Chemistry' | 'Computer Science';
export type AcademicLevel = 'O-Level' | 'A-Level';
export type ResourceType = 'note' | 'past_paper' | 'marking_scheme' | 'revision_question';
export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface Resource {
  _id: string;
  title: string;
  description?: string;
  subject: Subject;
  level: AcademicLevel;
  type: ResourceType;
  year?: number;
  fileUrl: string;
  linkedPaperId?: {
    _id: string;
    title: string;
    fileUrl: string;
    type: ResourceType;
    year?: number;
  } | null;
  uploadedBy: {
    _id: string;
    name: string;
    email: string;
    role: UserRole;
  };
  downloadsCount: number;
  createdAt: string;
}

export interface Booking {
  _id: string;
  studentId: { _id: string; name: string; email: string };
  teacherId: { _id: string; name: string; email: string; bio?: string };
  subject: Subject;
  scheduledAt: string;
  durationMinutes: number;
  status: BookingStatus;
  meetingLink?: string;
  notes?: string;
  createdAt: string;
}

export interface CourseLesson {
  _id?: string;
  title: string;
  content: string;
  resourceUrl?: string;
  order: number;
}

export interface McqQuestion {
  _id?: string;
  questionText: string;
  options: string[];
  correctOptionIndex?: number;
  explanation?: string;
}

export interface CourseSummary {
  _id: string;
  title: string;
  description: string;
  subject: Subject;
  level: AcademicLevel;
  lessons: { _id?: string }[];
  questions: { _id?: string }[];
  createdBy: { _id: string; name: string };
  createdAt: string;
}

export interface CourseDetail extends Omit<CourseSummary, 'lessons' | 'questions'> {
  lessons: CourseLesson[];
  questions: McqQuestion[];
}

export interface QuizAttempt {
  _id: string;
  answers: number[];
  score: number;
  totalQuestions: number;
  percentage: number;
  createdAt: string;
}

export interface QuizQuestionBreakdown {
  questionText: string;
  selectedOption: number;
  correctOptionIndex: number;
  isCorrect: boolean;
  explanation: string;
}