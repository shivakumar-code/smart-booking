import User from "../models/User.js";
import bcrypt from "bcryptjs";

export const createUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // Check password provided
        if (!password) {
            return res.status(400).json({ message: "Password is required" });
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user with hashed password
        const newUser = new User({
            name,
            email,
            password: hashedPassword
        });

        await newUser.save();

        res.status(201).json({
            message: "User created successfully",
            user: { name, email }  // Do NOT return hashed password
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};