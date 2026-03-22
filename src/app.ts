import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';

import userRoutes from './modules/user/user.routes';
import projectRoutes from './modules/project/project.routes';
import taskRoutes from './modules/task/task.routes';

const app = express();

app.use(cors());
app.use(express.json());
app.use(cookieParser());

// rotas
app.use('/users', userRoutes);
app.use('/projects', projectRoutes);
app.use('/tasks', taskRoutes);

export { app };