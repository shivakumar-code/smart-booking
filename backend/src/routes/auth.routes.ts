import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { validateRegistration, validateLogin, validatePasswordRecovery } from '../validators/auth.validator';

const router = Router();
const authController = new AuthController();

router.post('/register', validateRegistration, authController.register);
router.post('/login', validateLogin, authController.login);
router.post('/password-recovery', validatePasswordRecovery, authController.passwordRecovery);

export default router;