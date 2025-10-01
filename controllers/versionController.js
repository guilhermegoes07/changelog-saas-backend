import { v4 as uuidv4 } from 'uuid';
import { validationResult } from 'express-validator';
import db from '../database.js';

export class VersionController {
    getVersions = async (req, res) => {
        const { projectId } = req.params;
        try {
            const allProjects = await db.getData('/projects');
            const project = allProjects.find(p => p.id === projectId && p.userId === req.user.id);
            if (!project) {
                return res.status(404).json({ message: 'Project not found or access denied' });
            }

            const allVersions = await db.getData('/versions');
            const projectVersions = allVersions.filter(v => v.projectId === projectId);
            projectVersions.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
            
            const responseVersions = projectVersions.map(({ id, version_number, content, created_at }) => ({ id, version_number, content, created_at }));
            res.status(200).json(responseVersions);
        } catch (error) {
            res.status(500).json({ message: 'Server error fetching versions' });
        }
    };

    createVersion = async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { projectId } = req.params;
        const { version_number, content } = req.body;

        try {
            const allProjects = await db.getData('/projects');
            const project = allProjects.find(p => p.id === projectId && p.userId === req.user.id);
            if (!project) {
                return res.status(404).json({ message: 'Project not found or access denied' });
            }

            const newVersion = {
                id: uuidv4(),
                projectId,
                version_number,
                content,
                created_at: new Date().toISOString()
            };

            await db.push('/versions[]', newVersion, true);
            res.status(201).json(newVersion);
        } catch (error) {
            res.status(500).json({ message: 'Server error creating version' });
        }
    };
}