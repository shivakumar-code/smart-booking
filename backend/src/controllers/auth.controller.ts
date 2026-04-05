import { Request, Response } from 'express';
import AuthService from '../services/auth.service';

class AuthController {
    async register(req: Request, res: Response) {
        try {
            const user = await AuthService.createUser(req.body);
            res.status(201).json({ message: 'User registered successfully', user });
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }

    async login(req: Request, res: Response) {
        try {
            const { token, user } = await AuthService.validateUser(req.body);
            res.status(200).json({ message: 'Login successful', token, user });
        } catch (error) {
            res.status(401).json({ message: error.message });
        }
    }

    async recoverPassword(req: Request, res: Response) {
        try {
            await AuthService.sendPasswordRecoveryEmail(req.body.email);
            res.status(200).json({ message: 'Password recovery email sent' });
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
}

export default new AuthController();