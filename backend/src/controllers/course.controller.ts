import { Request, Response } from 'express';
import { Course } from '../models/Course.js';
import { QuizAttempt } from '../models/QuizAttempt.js';

// @desc    Get published courses (public metadata preview)
// @route   GET /api/courses
export const getCourses = async (req: Request, res: Response): Promise<void> => {
  try {
    const { subject, level } = req.query;
    const filter: Record<string, any> = { isPublished: true };
    if (subject) filter.subject = subject;
    if (level) filter.level = level;

    const courses = await Course.find(filter)
      .select('title description subject level lessons questions._id createdBy createdAt')
      .populate('createdBy', 'name')
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: courses.length, data: courses });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching courses', error: (error as Error).message });
  }
};

// @desc    Get full course lessons & MCQ questions (Protected - Signed-in users only)
// @route   GET /api/courses/:id
export const getCourseById = async (req: Request, res: Response): Promise<void> => {
  try {
    const course = await Course.findById(req.params.id).populate('createdBy', 'name');
    if (!course) {
      res.status(404).json({ message: 'Course not found' });
      return;
    }

    const courseObj = course.toObject();

    // Hide correct answers for students taking the quiz
    if (req.user?.role === 'student') {
      courseObj.questions = courseObj.questions.map(({ correctOptionIndex, explanation, ...q }) => q as any);
    }

    const attempts = await QuizAttempt.find({
      studentId: req.user?.userId,
      courseId: course._id,
    }).sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: { course: courseObj, attempts } });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching course details', error: (error as Error).message });
  }
};

// @desc    Create a course with lessons & MCQs (Teacher/Admin)
// @route   POST /api/courses
export const createCourse = async (req: Request, res: Response): Promise<void> => {
  try {
    const { title, description, subject, level, lessons, questions } = req.body;

    if (!title || !description || !subject || !level) {
      res.status(400).json({ message: 'Title, description, subject, and level are required' });
      return;
    }

    const course = await Course.create({
      title,
      description,
      subject,
      level,
      lessons: lessons || [],
      questions: questions || [],
      createdBy: req.user?.userId,
    });

    res.status(201).json({ success: true, message: 'Course created successfully', data: course });
  } catch (error) {
    res.status(500).json({ message: 'Error creating course', error: (error as Error).message });
  }
};

// @desc    Grade MCQ submission & record attempt (Protected)
// @route   POST /api/courses/:id/submit
export const submitQuizAttempt = async (req: Request, res: Response): Promise<void> => {
  try {
    const { answers } = req.body as { answers: number[] };
    const course = await Course.findById(req.params.id);

    if (!course) {
      res.status(404).json({ message: 'Course not found' });
      return;
    }

    if (!Array.isArray(answers) || answers.length !== course.questions.length) {
      res.status(400).json({ message: 'Please answer all questions before submitting' });
      return;
    }

    let score = 0;
    const breakdown = course.questions.map((q, idx) => {
      const isCorrect = answers[idx] === q.correctOptionIndex;
      if (isCorrect) score += 1;
      return {
        questionText: q.questionText,
        selectedOption: answers[idx],
        correctOptionIndex: q.correctOptionIndex,
        isCorrect,
        explanation: q.explanation || '',
      };
    });

    const totalQuestions = course.questions.length;
    const percentage = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;

    const attempt = await QuizAttempt.create({
      studentId: req.user?.userId,
      courseId: course._id,
      answers,
      score,
      totalQuestions,
      percentage,
    });

    res.status(201).json({
      success: true,
      message: `Quiz submitted! You scored ${score}/${totalQuestions} (${percentage}%)`,
      data: { attempt, breakdown },
    });
  } catch (error) {
    res.status(500).json({ message: 'Error submitting quiz', error: (error as Error).message });
  }
};