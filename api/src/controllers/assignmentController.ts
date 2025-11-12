import type { Response } from 'express';
import Joi from 'joi';
import Assignment from '../models/Assignment.ts';
import { asyncHandler } from '../middleware/errorHandler.ts';
import { AuthRequest } from '../middleware/auth.ts';

const assignmentSchema = Joi.object({
  title: Joi.string().min(1).max(200).required(),
  description: Joi.string().min(1).max(2000).required(),
  deadline: Joi.date().iso().required(),
});

export const createAssignment = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { error } = assignmentSchema.validate(req.body);
  if (error) {
    res.status(400).json({ message: error.details[0].message });
    return;
  }

  const { title, description, deadline } = req.body;

  const assignment = new Assignment({
    title,
    description,
    deadline,
    createdBy: req.user!._id,
  });

  await assignment.save();
  res.status(201).json(assignment);
});

export const getAssignments = asyncHandler(async (req: AuthRequest, res: Response) => {
  const assignments = await Assignment.find()
    .populate('createdBy', 'name email')
    .sort({ createdAt: -1 });
  
  res.json(assignments);
});

export const getAssignment = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  
  const assignment = await Assignment.findById(id).populate('createdBy', 'name email');
  
  if (!assignment) {
    res.status(404).json({ message: 'Assignment not found' });
    return;
  }

  res.json(assignment);
});

export const updateAssignment = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { error } = assignmentSchema.validate(req.body);
  
  if (error) {
    res.status(400).json({ message: error.details[0].message });
    return;
  }

  const assignment = await Assignment.findById(id);
  
  if (!assignment) {
    res.status(404).json({ message: 'Assignment not found' });
    return;
  }

  const { title, description, deadline } = req.body;
  
  assignment.title = title;
  assignment.description = description;
  assignment.deadline = deadline;
  
  await assignment.save();
  res.json(assignment);
});

export const deleteAssignment = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  
  const assignment = await Assignment.findById(id);
  
  if (!assignment) {
    res.status(404).json({ message: 'Assignment not found' });
    return;
  }

  await Assignment.findByIdAndDelete(id);
  res.json({ message: 'Assignment deleted successfully' });
});