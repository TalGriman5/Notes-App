import { Request, Response, NextFunction } from 'express';

export const validateNote = (req: Request, res: Response, next: NextFunction) => {
  const { content, author } = req.body;

  // make sure content exists 
  if (!content || typeof content !== 'string' || content.trim() === '') {
    return res.status(400).json({ error: 'Content is required' });
  }

  // if title is missing , give it a default
  if (!req.body.title || typeof req.body.title !== 'string' || req.body.title.trim() === '') {
    req.body.title = 'Untitled Note';
  }

  if (author) {
    if (!author.name || typeof author.name !== 'string' || author.name.trim() === '') {
      return res.status(400).json({ error: 'Author name is required' });
    }
    if (!author.email || typeof author.email !== 'string' || author.email.trim() === '') {
      return res.status(400).json({ error: 'Author email is required' });
    }
  }

  next();
};