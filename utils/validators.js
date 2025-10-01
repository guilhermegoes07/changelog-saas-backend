import { body } from 'express-validator';

export const registerValidation = [
    body('email').isEmail().withMessage('Please enter a valid email'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
];

export const loginValidation = [
    body('email').isEmail().withMessage('Please enter a valid email'),
    body('password').notEmpty().withMessage('Password is required'),
];

export const projectValidation = [
    body('name').notEmpty().trim().withMessage('Project name is required'),
];

export const versionValidation = [
    body('version_number').notEmpty().trim().withMessage('Version number is required'),
    body('content').notEmpty().withMessage('Content is required'),
];