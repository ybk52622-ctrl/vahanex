import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { validationResult } from 'express-validator';
import Admin from '../models/Admin.js';

function createToken(admin) {
  return jwt.sign(
    { adminId: admin._id, email: admin.email },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
}

export async function signup(request, response, next) {
  try {
    const errors = validationResult(request);
    if (!errors.isEmpty()) {
      return response.status(400).json({ message: 'Invalid signup details', errors: errors.array() });
    }

    const email = request.body.email.toLowerCase();
    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) {
      return response.status(409).json({ message: 'An account with this email already exists' });
    }

    const passwordHash = await bcrypt.hash(request.body.password, 12);
    const admin = await Admin.create({ email, passwordHash });

    return response.status(201).json({
      token: createToken(admin),
      admin: { email: admin.email }
    });
  } catch (error) {
    return next(error);
  }
}

export async function login(request, response, next) {
  try {
    const errors = validationResult(request);
    if (!errors.isEmpty()) {
      return response.status(400).json({ message: 'Invalid login details', errors: errors.array() });
    }

    const admin = await Admin.findOne({ email: request.body.email.toLowerCase() });
    if (!admin || !(await admin.comparePassword(request.body.password))) {
      return response.status(401).json({ message: 'Invalid email or password' });
    }

    return response.json({ token: createToken(admin), admin: { email: admin.email } });
  } catch (error) {
    return next(error);
  }
}
