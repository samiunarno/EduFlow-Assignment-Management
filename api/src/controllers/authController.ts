import type { Request, Response } from 'express';
import Joi from 'joi';
import User from '../models/User.ts';
import { generateToken } from '../utils/generateToken.ts';
import { asyncHandler } from '../middleware/errorHandler.ts';
import { AuthRequest } from '../middleware/auth.ts';

// Validation schemas
const registerSchema = Joi.object({
  name: Joi.string().min(2).max(50).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

export const register = asyncHandler(async (req: Request, res: Response) => {
  const { error } = registerSchema.validate(req.body);
  if (error) {
    res.status(400).json({ message: error.details[0].message });
    return;
  }

  const { name, email, password } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    res.status(400).json({ message: 'User already exists' });
    return;
  }

  const user = new User({
    name,
    email,
    password,
    role: 'student',
    approved: false,
  });

  await user.save();

  res.status(201).json({
    message: 'Registration successful. Please wait for admin approval.',
  });
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const { error } = loginSchema.validate(req.body);
  if (error) {
    res.status(400).json({ message: error.details[0].message });
    return;
  }

  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user || !(await user.comparePassword(password))) {
    res.status(401).json({ message: 'Invalid credentials' });
    return;
  }

  if (!user.approved) {
    res.status(403).json({ message: 'Account pending approval' });
    return;
  }

  const token = generateToken(user._id.toString());

  res.json({
    token,
    user: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      approved: user.approved,
      createdAt: user.createdAt,
    },
  });
});

export const getMe = asyncHandler(async (req: AuthRequest, res: Response) => {
  const user = req.user!;
  res.json({
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    approved: user.approved,
    createdAt: user.createdAt,
  });
});