import { User } from '../models/user.model';
import { sendPasswordRecoveryEmail } from '../utils/mailer';
import { hash, compare } from 'bcrypt';
import { sign } from 'jsonwebtoken';

export class AuthService {
    async register(userData) {
        const hashedPassword = await hash(userData.password, 10);
        const user = new User({ ...userData, password: hashedPassword });
        return await user.save();
    }

    async login(email, password) {
        const user = await User.findOne({ email });
        if (!user) {
            throw new Error('User not found');
        }
        const isMatch = await compare(password, user.password);
        if (!isMatch) {
            throw new Error('Invalid credentials');
        }
        const token = sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        return { token, user };
    }

    async recoverPassword(email) {
        const user = await User.findOne({ email });
        if (!user) {
            throw new Error('User not found');
        }
        const recoveryToken = sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
        await sendPasswordRecoveryEmail(user.email, recoveryToken);
        return { message: 'Recovery email sent' };
    }
}