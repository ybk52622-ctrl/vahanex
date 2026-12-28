import { validationResult } from 'express-validator';
import DemoRequest from '../models/DemoRequest.js';

export async function createDemoRequest(request, response, next) {
  try {
    const errors = validationResult(request);
    if (!errors.isEmpty()) {
      return response.status(400).json({ message: 'Invalid demo request', errors: errors.array() });
    }

    const demoRequest = await DemoRequest.create(request.body);
    return response.status(201).json({
      message: 'Demo request saved',
      requestId: demoRequest._id
    });
  } catch (error) {
    return next(error);
  }
}

export async function listDemoRequests(_request, response, next) {
  try {
    const requests = await DemoRequest.find().sort({ createdAt: -1 });
    return response.json({ requests });
  } catch (error) {
    return next(error);
  }
}
