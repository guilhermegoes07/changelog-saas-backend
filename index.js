import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import db from './database.js'; // Apenas para garantir que o setup rode
import { protect } from './middleware/authMiddleware.js';

import { registerValidation, loginValidation, projectValidation, versionValidation } from './utils/validators.js';

import { AuthController } from './controllers/authController.js';
import { ProjectController } from './controllers/projectController.js';
import { VersionController } from './controllers/versionController.js';
import { ChangelogController } from './controllers/changelogController.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const authController = new AuthController();
const projectController = new ProjectController();
const versionController = new VersionController();
const changelogController = new ChangelogController();

const apiRouter = express.Router();

apiRouter.post('/auth/register', registerValidation, authController.register);
apiRouter.post('/auth/login', loginValidation, authController.login);

apiRouter.get('/projects', protect, projectController.getProjects);
apiRouter.post('/projects', protect, projectValidation, projectController.createProject);

apiRouter.get('/projects/:projectId/versions', protect, versionController.getVersions);
apiRouter.post('/projects/:projectId/versions', protect, versionValidation, versionController.createVersion);

apiRouter.get('/changelog/:apiKey/latest', changelogController.getLatestChangelog);

app.use('/api/v1', apiRouter);

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});