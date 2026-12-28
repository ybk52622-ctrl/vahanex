import express from 'express';
import { body } from 'express-validator';
import { login, signup } from '../controllers/authController.js';

const router = express.Router();

router.post('/login', [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 })
], login);

router.post('/signup', [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 })
], signup);

export default router;
