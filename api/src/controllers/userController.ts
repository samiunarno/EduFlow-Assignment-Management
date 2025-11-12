import type { Response } from 'express';
import Joi from 'joi';
import User from '../models/User.ts';
import { asyncHandler } from '../middleware/errorHandler.ts';
import { AuthRequest } from '../middleware/auth.ts';

export const getUsers = asyncHandler(async (req: AuthRequest, res: Response) => {
  const users = await User.find({ approved: true }).select('-password');
  res.json(users);
});

export const getPendingUsers = asyncHandler(async (req: AuthRequest, res: Response) => {
  const users = await User.find({ approved: false }).select('-password');
  res.json(users);
});

export const approveUser = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  
  const user = await User.findById(id);
  if (!user) {
    res.status(404).json({ message: 'User not found' });
    return;
  }

  user.approved = true;
  await user.save();

  res.json({ message: 'User approved successfully' });
});

export const updateUserRole = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { role } = req.body;

  const roleSchema = Joi.object({
    role: Joi.string().valid('admin', 'monitor', 'student').required(),
  });

  const { error } = roleSchema.validate({ role });
  if (error) {
    res.status(400).json({ message: error.details[0].message });
    return;
  }

  const user = await User.findById(id);
  if (!user) {
    res.status(404).json({ message: 'User not found' });
    return;
  }

  user.role = role;
  await user.save();

  res.json({ message: 'User role updated successfully' });
});

export const deleteUser = asyncHandler(async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  
  const user = await User.findById(id);
  if (!user) {
    res.status(404).json({ message: 'User not found' });
    return;
  }

  await User.findByIdAndDelete(id);
  res.json({ message: 'User deleted successfully' });
});