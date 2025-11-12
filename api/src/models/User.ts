import mongoose, { Document, Schema } from 'mongoose';
import bcrypt from 'bcryptjs';

// ✅ Define the interface
export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'monitor' | 'student';
  approved: boolean;
  createdAt: Date;
  comparePassword(password: string): Promise<boolean>;
}

// ✅ Define schema
const userSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    role: {
      type: String,
      enum: ['admin', 'monitor', 'student'],
      default: 'student',
    },
    approved: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

// ✅ Password hashing middleware
userSchema.pre<IUser>('save', async function (next) {
  if (!this.isModified('password')) return next();

  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error as undefined);
  }
});

// ✅ Password comparison method
userSchema.methods.comparePassword = async function (
  password: string
): Promise<boolean> {
  return bcrypt.compare(password, this.password);
};

// ✅ Export model
const User = mongoose.model<IUser>('User', userSchema);
export default User;
