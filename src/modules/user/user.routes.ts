import { Router } from 'express';
import { UserController } from './user.controller';

const router = Router();
const userController = new UserController();

// registro
router.post('/register', userController.register);

// login
router.post('/login', userController.login);

export default router;