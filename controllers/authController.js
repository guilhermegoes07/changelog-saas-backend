import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { validationResult } from 'express-validator';
import db from '../database.js';

export class AuthController {
    register = async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { email, password } = req.body;
        try {
            const users = await db.getData('/users');
            const existingUser = users.find(u => u.email === email);
            if (existingUser) {
                return res.status(400).json({ message: 'Email already exists' });
            }

            const hashedPassword = await bcrypt.hash(password, 12);
            const userId = uuidv4();
            const now = new Date().toISOString();
            
            await db.push('/users[]', { id: userId, email, hashedPassword, createdAt: now });

            res.status(201).json({ userId, email });
        } catch (error) {
            res.status(500).json({ message: 'Server error during registration' });
        }
    };

    login = async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }
        
        const { email, password } = req.body;
        try {
            const users = await db.getData('/users');
            const user = users.find(u => u.email === email);
            if (!user) {
                return res.status(401).json({ message: 'Invalid credentials' });
            }

            const isMatch = await bcrypt.compare(password, user.hashedPassword);
            if (!isMatch) {
                return res.status(401).json({ message: 'Invalid credentials' });
            }

            const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
            res.status(200).json({ token, expiresIn: 3600 });
        } catch (error) {
            res.status(500).json({ message: 'Server error during login' });
        }
    };
}