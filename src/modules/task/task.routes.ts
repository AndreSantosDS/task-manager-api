import { Router } from 'express';
import { TaskController } from './task.controller';
import { authMiddleware } from '../../modules/middlewares/auth.middleware';

const router = Router();
const taskController = new TaskController();

// criar tarefa
router.post('/:projectId', authMiddleware, taskController.create);

// listar tarefas
router.get('/', authMiddleware, taskController.findAll);

// atualizar tarefa (status, prioridade, etc)
router.patch('/:id', authMiddleware, taskController.update);

// deletar tarefa
router.delete('/:id', authMiddleware, taskController.delete);

export default router;