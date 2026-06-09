import { Request, Response } from 'express';
import * as userService from '../services/userService';

export const createUser = async (req: Request, res: Response) => {
  const { name, email, username, password } = req.body;
  
  // basic validation just in case
  if (!name || !email || !username || !password) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  const savedUser = await userService.createUser(name, email, username, password);
  
  // 201 for created users
  res.status(201).json(savedUser);
};

export const loginUser = async (req: Request, res: Response) => {
  const { username, password } = req.body;

  const result = await userService.loginUser(username, password);

  //return 401 for bad credentials
  if (!result) {
    return res.status(401).json({ error: 'invalid username or password' });
  }

  // return 200 OK with the token
  res.status(200).json(result);
};