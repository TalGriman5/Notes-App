import { Request, Response, NextFunction } from 'express';
import fs from 'fs';
import path from 'path';

export const requestLogger = (req: Request, res: Response, next: NextFunction) => {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const route = req.originalUrl;
  const body = req.body && Object.keys(req.body).length > 0 ? JSON.stringify(req.body) : '';

  const logEntry = `[${timestamp}] ${method} ${route} ${body}\n`;
  const logFilePath = path.join(process.cwd(), 'log.txt');

  fs.appendFile(logFilePath, logEntry, (err) => {
    if (err) console.error('Error writing to log.txt:', err);
  });

  next();
};