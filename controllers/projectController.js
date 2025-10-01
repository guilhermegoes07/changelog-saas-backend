import { v4 as uuidv4 } from 'uuid';
import { validationResult } from 'express-validator';
import db from '../database.js';

export class ProjectController {
    getProjects = async (req, res) => {
        try {
            const allProjects = await db.getData('/projects');
            const userProjects = allProjects.filter(p => p.userId === req.user.id);
            const responseProjects = userProjects.map(({ id, name, apiKey }) => ({ id, name, apiKey }));
            res.status(200).json(responseProjects);
        } catch (error) {
            res.status(500).json({ message: 'Server error fetching projects' });
        }
    };

    createProject = async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { name } = req.body;
        const newProject = {
            id: uuidv4(),
            userId: req.user.id,
            name,
            apiKey: uuidv4(),
            createdAt: new Date().toISOString()
        };

        try {
            await db.push('/projects[]', newProject);
            res.status(201).json({ id: newProject.id, name: newProject.name, apiKey: newProject.apiKey });
        } catch (error) {
            res.status(500).json({ message: 'Server error creating project' });
        }
    };
}