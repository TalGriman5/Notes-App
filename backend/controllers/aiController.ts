import { Request, Response } from 'express';
import { runAgent } from '../services/aiService';

export const completeAi = async (req: Request, res: Response) => {
  const { prompt } = req.body;
  
  if (!prompt) {
    return res.status(400).json({ error: 'prompt is missing' });
  }

  // the express-async-errors package will catch 502 or 504 errors thrown by runAgent
  const result = await runAgent({ prompt });
  res.status(200).json(result);
};