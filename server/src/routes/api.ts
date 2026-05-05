import { Router } from 'express';
import { sendEmail } from '../controllers/emailController';

const router = Router();

// Public endpoint for SDK/Frontend
router.post('/send', sendEmail);

export default router;
