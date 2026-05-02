import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || 'devsecret';

export const register = async (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ message: 'Name, email and password are required' });
    }
    if (typeof password !== 'string' || password.length < 6) {
        return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    try {
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ message: "User already exists" });

        const hashedPassword = await bcrypt.hash(password, 10);
        user = new User({ name, email, password: hashedPassword });
        await user.save();

        const token = jwt.sign({ id: user._id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });

        return res.status(201).json({
            message: "User registered",
            user: { id: user._id, name: user.name, email: user.email },
            token
        });
    } catch (err) {
        console.error('register error:', err && err.stack ? err.stack : err);
        if (err.code === 11000) {
            return res.status(400).json({ message: 'Email already in use' });
        }
        return res.status(500).json({ message: 'Server Error', error: err?.message });
    }
};

export async function login(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email and password required' });

    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: user._id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
    return res.json({ user: { id: user._id, email: user.email, name: user.name }, token });
  } catch (err) {
    console.error('login error:', err && err.stack ? err.stack : err);
    return res.status(500).json({ message: 'Server error', error: err?.message });
  }
}