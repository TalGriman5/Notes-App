import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import User from '../models/user';
import { JWT_SECRET, SALT_ROUNDS } from '../consts';

export const createUser = async (name: string, email: string, username: string, passwordPlain: string) => {
  // hash the password using bcrypt so we don't save plain text
  const passwordHash = await bcrypt.hash(passwordPlain, SALT_ROUNDS);

  const user = new User({
    name,
    email,
    username,
    passwordHash,
  });

  return await user.save();
};

export const loginUser = async (username: string, passwordPlain: string) => {
  const user = await User.findOne({ username });
  
  // check if we found a user and if the password matches the hash
  const passwordCorrect = user === null
    ? false
    : await bcrypt.compare(passwordPlain, user.passwordHash);

  if (!(user && passwordCorrect)) {
    return null; // will trigger a 401 in the controller
  }

  // payload for the jwt token
  const userForToken = {
    username: user.username,
    id: user._id,
  };

  const token = jwt.sign(userForToken, JWT_SECRET);

  // returning what the frontend needs
  return { token, username: user.username, name: user.name, email: user.email };
};