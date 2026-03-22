import { Router } from 'express';
import { ProjectController } from './project.controller';
import { authMiddleware } from '../../modules/middlewares/auth.middleware';

const router = Router();
const projectController = new ProjectController ();

// criar projeto (precisa estar logado)
router.post('/', authMiddleware, projectController.create);

// listar projetos do usuário
router.get('/', authMiddleware, projectController.findAll);

export default router;