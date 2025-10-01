import db from '../database.js';

export class ChangelogController {
    getLatestChangelog = async (req, res) => {
        const { apiKey } = req.params;
        try {
            const allProjects = await db.getData('/projects');
            const project = allProjects.find(p => p.apiKey === apiKey);
            if (!project) {
                return res.status(404).json({ message: 'apiKey not found' });
            }

            const allVersions = await db.getData('/versions');
            const projectVersions = allVersions.filter(v => v.projectId === project.id);
            if (projectVersions.length === 0) {
                return res.status(404).json({ message: 'Project has no versions' });
            }

            projectVersions.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
            const latestVersion = projectVersions[0];

            res.status(200).json({
                version_number: latestVersion.version_number,
                content: latestVersion.content,
                created_at: latestVersion.created_at
            });
        } catch (error) {
            res.status(500).json({ message: 'Server error fetching changelog' });
        }
    };
}