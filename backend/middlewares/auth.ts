import { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../consts';

// extend the express Request object so we can attach the user to it safely
declare global {
  namespace Express {
    interface Request {
      user?: { id: string; username: string };
    }
  }
}

export const authenticate = (req: Request, res: Response, next: NextFunction) => {
  // frontend sends token in the Authorization header like "Bearer <token>"
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'token missing or invalid' });
  }

  const token = authHeader.split(' ')[1];
  
  try {
    // verify the token using our secret key
    const decoded = jwt.verify(token, JWT_SECRET) as { id: string; username: string };
    
    // attach the user info to the request so the controller can use it later
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'token expired or invalid' });
  }
};