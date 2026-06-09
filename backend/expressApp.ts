import cors from 'cors';
import express, { NextFunction, Request, Response } from 'express';
import 'express-async-errors';
import { requestLogger } from './middlewares/logger';
import aiRoutes from './routes/aiRoutes'; // new ai routes for the assistant
import noteRoutes from './routes/noteRoutes';
import userRoutes from './routes/userRoutes';

const app = express();

app.use(express.json()); 

app.use(cors({
  exposedHeaders: ['X-Total-Count'],
}));

app.use(requestLogger);

app.use('/notes', noteRoutes);
app.use('/ai', aiRoutes); // mount the AI router under /ai
app.use('/', userRoutes); // mount the auth routes

app.get('/health', (req, res) => {
  res.send('OK');
});

// the global error handler will automatically catch 502/504 status codes from the AI agent
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  const status = err.status || 500;
  res.status(status).json({ error: err.message || 'Internal Server Error' });
});

export default app;