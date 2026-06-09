import { Router } from 'express';
import { createUser, loginUser } from '../controllers/userController';

const router = Router();

//routes for auth
router.post('/users', createUser);
router.post('/login', loginUser);

export default router;