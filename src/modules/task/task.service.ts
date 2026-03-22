import { prisma } from "../../config/prisma";

interface CreateTask {
  title: string;
  description?: string;
  status?: "TODO" | "DOING" | "DONE";
  priority?: "LOW" | "MEDIUM" | "HIGH";
  dueDate?: string | Date;
  projectId: string;
}

interface updateTask {
  title: string;
  description?: string;
  status?: "TODO" | "DOING" | "DONE";
  priority?: "LOW" | "MEDIUM" | "HIGH";
  dueDate?: string | Date;
  taskId: string;
}

interface deleteTask {
  taskId: string;
}

type FindAllTask = {
  userId: string;
};

export class TaskService {
  async create(data: CreateTask) {
    try {
      const task = await prisma.task.create({
        data: {
          title: data.title,
          description: data.description,
          status: data.status,
          priority: data.priority,
          dueDate: data.dueDate ? new Date(data.dueDate) : null,
          project: { connect: { id: data.projectId } },
        },
      });

      return task;
    } catch (error: any) {
      throw new Error("Erro ao criar a tarefa");
    }
  }

  async findAll(data: FindAllTask) {
    try {
      const tasks = await prisma.task.findMany({
        where: {
          project: {
            userId: data.userId,
          },
        },
        include: {
          project: true,
        },
        orderBy: {
          dueDate: "asc",
        },
      });

      return tasks;
    } catch (error: any) {
      throw new Error("Erro ao listar tarefas");
    }
  }

  async update(data: updateTask) {
    try {
      const updatedTask = await prisma.task.update({
        where: { id: data.taskId },
        data: {
          title: data.title,
          description: data.description,
          status: data.status,
          priority: data.priority,
          dueDate: data.dueDate ? new Date(data.dueDate) : null,
        },
      });
      return updatedTask;
    } catch (error: any) {
      throw new Error("Tarefa não encontrada ou erro ao atualizar");
    }
  }

  async delete(data: deleteTask) {
    try {
      const deletedTask = await prisma.task.delete({
        where: { id: data.taskId },
      });
      return deletedTask;
    } catch (error) {
      throw new Error("Tarefa não encontrada ou erro ao deletar");
    }
  }
}
