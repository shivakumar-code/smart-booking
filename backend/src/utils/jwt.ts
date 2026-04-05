import jwt from 'jsonwebtoken';

const secretKey = process.env.JWT_SECRET || 'your-secret-key';
const tokenExpiry = '1h'; // Token expiry time

export const generateToken = (userId: string) => {
    const payload = { id: userId };
    return jwt.sign(payload, secretKey, { expiresIn: tokenExpiry });
};

export const verifyToken = (token: string) => {
    try {
        return jwt.verify(token, secretKey);
    } catch (error) {
        return null;
    }
};