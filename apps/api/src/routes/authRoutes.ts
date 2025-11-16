import { Router } from 'express';
import { login, refresh, registerDIY } from '../controllers/authController.js';

const router = Router();

router.post('/register', registerDIY);
router.post('/login', login);
router.post('/refresh', refresh);

export default router;
