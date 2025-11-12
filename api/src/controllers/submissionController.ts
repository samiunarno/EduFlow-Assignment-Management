import type { Response } from 'express';
import Assignment from '../models/Assignment.ts';
import Submission from '../models/Submission.ts';
import User from '../models/User.ts';
import { asyncHandler } from '../middleware/errorHandler.ts';
import { AuthRequest } from '../middleware/auth.ts';
import { validateFilename } from '../utils/validateFile.ts';
import { isDeadlinePassed } from '../utils/validateDeadline.ts';
import { sendAssignmentSubmission } from '../services/emailService.ts';

export const submitAssignment = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { id: assignmentId } = req.params;
  const file = req.file;

  if (!file) {
    res.status(400).json({ message: 'PDF file is required' });
    return;
  }

  // Validate filename pattern
  if (!validateFilename(file.originalname)) {
    res.status(400).json({ 
      message: 'Filename must contain only Chinese characters and end with .pdf (e.g., 王小明.pdf)' 
    });
    return;
  }

  // Check if assignment exists
  const assignment = await Assignment.findById(assignmentId);
  if (!assignment) {
    res.status(404).json({ message: 'Assignment not found' });
    return;
  }

  // Check deadline
  if (isDeadlinePassed(assignment.deadline)) {
    res.status(400).json({ message: 'Assignment deadline has passed' });
    return;
  }

  // Check if student has already submitted
  const existingSubmission = await Submission.findOne({
    assignmentId,
    studentId: req.user!._id,
  });

  if (existingSubmission) {
    res.status(400).json({ message: 'You have already submitted this assignment' });
    return;
  }

  try {
    // Send email with PDF attachment
    const messageId = await sendAssignmentSubmission(
      req.user!.name,
      assignment.title,
      file.originalname,
      file.buffer
    );

    // Create submission record
    const submission = new Submission({
      assignmentId,
      studentId: req.user!._id,
      filename: file.originalname,
      emailMessageId: messageId,
    });

    await submission.save();

    res.status(201).json({
      message: 'Assignment submitted successfully. PDF has been emailed to the monitor.',
      submission: {
        _id: submission._id,
        filename: submission.filename,
        uploadedAt: submission.createdAt,
      },
    });
  } catch (error) {
    console.error('Email sending error:', error);
    res.status(500).json({ message: 'Failed to send submission email' });
  }
});

export const getSubmissions = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { id: assignmentId } = req.params;

  const submissions = await Submission.find({ assignmentId })
    .populate('studentId', 'name email')
    .populate('assignmentId', 'title')
    .sort({ createdAt: -1 });

  res.json(submissions);
});

export const getMySubmission = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { id: assignmentId } = req.params;

  const submission = await Submission.findOne({
    assignmentId,
    studentId: req.user!._id,
  }).populate('assignmentId', 'title');

  if (!submission) {
    res.status(404).json({ message: 'No submission found' });
    return;
  }

  res.json(submission);
});

// Stats endpoints
export const getAdminStats = asyncHandler(async (req: AuthRequest, res: Response) => {
  const [totalUsers, pendingApprovals, totalAssignments, totalSubmissions] = await Promise.all([
    User.countDocuments({ approved: true }),
    User.countDocuments({ approved: false }),
    Assignment.countDocuments(),
    Submission.countDocuments(),
  ]);

  res.json({
    totalUsers,
    pendingApprovals,
    totalAssignments,
    totalSubmissions,
  });
});

export const getMonitorStats = asyncHandler(async (req: AuthRequest, res: Response) => {
  const [assignmentsCreated, totalSubmissions, upcomingDeadlines] = await Promise.all([
    Assignment.countDocuments({ createdBy: req.user!._id }),
    Submission.countDocuments(),
    Assignment.countDocuments({
      deadline: { $gt: new Date() },
      createdBy: req.user!._id,
    }),
  ]);

  res.json({
    assignmentsCreated,
    totalSubmissions,
    upcomingDeadlines,
  });
});

export const getStudentStats = asyncHandler(async (req: AuthRequest, res: Response) => {
  const assignmentsAvailable = await Assignment.countDocuments();
  const submitted = await Submission.countDocuments({ studentId: req.user!._id });
  const pending = assignmentsAvailable - submitted;

  const nextAssignment = await Assignment.findOne({
    deadline: { $gt: new Date() },
  }).sort({ deadline: 1 });

  res.json({
    assignmentsAvailable,
    submitted,
    pending,
    nextDeadline: nextAssignment?.deadline || null,
  });
});