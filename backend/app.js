import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import authRoutes from './routes/authRoutes.js';
import demoRequestRoutes from './routes/demoRequestRoutes.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';
import { requestLogger } from './middleware/requestLogger.js';

const app = express();

app.use(requestLogger);
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173'
}));
app.use(express.json({ limit: '10kb' }));

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok', database: 'mongodb' });
});

app.use('/api/auth', authRoutes);
app.use('/api/demo-requests', demoRequestRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
