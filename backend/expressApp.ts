import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import 'express-async-errors'; 
import noteRoutes from './routes/noteRoutes';
import { requestLogger } from './middlewares/logger'; 

const app = express();

app.use(express.json()); 

app.use(cors({
  exposedHeaders: ['X-Total-Count'],
}));

app.use(requestLogger);

app.use('/notes', noteRoutes);

app.get('/health', (req, res) => {
  res.send('OK');
});

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  const status = err.status || 500;
  res.status(status).json({ error: err.message || 'Internal Server Error' });
});

export default app;