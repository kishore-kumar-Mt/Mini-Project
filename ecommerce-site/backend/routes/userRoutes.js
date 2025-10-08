import express from 'express';
import { register, login, getMe } from '../controllers/userController.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.post('/register', register);
router.post('/login', login);

// Protected route (requires authentication)
router.get('/me', auth, getMe);

export default router;
