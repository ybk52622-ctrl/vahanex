import express from 'express';
import { body } from 'express-validator';
import { createDemoRequest, listDemoRequests } from '../controllers/demoRequestController.js';
import { requireAuth } from '../middleware/auth.js';

const router = express.Router();

router.post('/', [
  body('name').trim().notEmpty().isLength({ max: 100 }),
  body('email').isEmail().normalizeEmail(),
  body('phone').trim().notEmpty().isLength({ max: 30 }),
  body('message').trim().notEmpty().isLength({ max: 2000 })
], createDemoRequest);

router.get('/', requireAuth, listDemoRequests);

export default router;
