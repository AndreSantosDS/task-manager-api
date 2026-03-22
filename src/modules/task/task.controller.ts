import { Request, Response } from "express";

import { TaskService } from "./task.service";

type AuthRequest = Request & {
  user?: {
    id: string;
  };
};

export class TaskController {
  private taskService = new TaskService();

  create = async (req: Request, res: Response) => {
    const projectId = req.params.projectId as string;
    const { title, description, status, priority, dueDate } = req.body;

    try {
      const task = await this.taskService.create({
        title,
        description,
        status,
        priority,
        dueDate,
        projectId,
      });

      return res.json({ message: "Tarefa criada com sucesso", task });
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  };

  findAll = async (req: Request, res: Response) => {
    const authReq = req as AuthRequest;

    if (!authReq.user) {
      return res.status(401).json({ message: "Não autorizado" });
    }

    const userId = authReq.user.id;

    try {
      const tasks = await this.taskService.findAll({ userId });
      return res.json({ message: "Lista de tarefas", tasks });
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  };

  update = async (req: Request, res: Response) => {
    const taskId = req.params.id as string;
    const { title, description, status, priority, dueDate } = req.body;

    try {
      const newTask = await this.taskService.update({
        title,
        description,
        status,
        priority,
        dueDate,
        taskId,
      });

      return res.json({ message: "Tarefa atualizada com sucesso", newTask });
    } catch (error: any) {
      return res.status(404).json({ message: error.message });
    }
  };

  delete = async (req: Request, res: Response) => {
    const taskId = req.params.id as string;
    try {
      const deletedTask = await this.taskService.delete({ taskId });
      return res.json({ message: "Tarefa deletada com sucesso", deletedTask });
    } catch (error: any) {
      return res.status(404).json({ message: error.message });
    }
  };
}
