import { Request, Response, NextFunction } from 'express';

// middleware to validate note data before it reaches the controller
export const validateNote = (req: Request, res: Response, next: NextFunction) => {
  const { title, content, author } = req.body;

  // make sure title exists and is not just empty spaces
  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'Title is required' });
  }

  // make sure content exists
  if (!content || typeof content !== 'string' || content.trim() === '') {
    return res.status(400).json({ error: 'Content is required' });
  }

  // author is optional, but if provided, it must have name and email
  if (author) {
    if (!author.name || typeof author.name !== 'string' || author.name.trim() === '') {
      return res.status(400).json({ error: 'Author name is required' });
    }
    if (!author.email || typeof author.email !== 'string' || author.email.trim() === '') {
      return res.status(400).json({ error: 'Author email is required' });
    }
  }

  // if everything is valid, pass the request to the controller
  next();
};