import { prisma } from "../../config/prisma";

type CreateProject = {
  name: string;
  userId: string;
};

type FindAllProject = {
  userId: string;
};

export class ProjectService {
  async create(data: CreateProject) {
    try {
      const project = await prisma.project.create({
        data: {
          name: data.name,
          userId: data.userId,
        },
      });
      return project;
    } catch (error: any) {
      throw new Error("Erro ao criar o projeto");
    }
  }

  async findAll(data: FindAllProject) {
    try {
      const projects = await prisma.project.findMany({
        where: {
          userId: data.userId,
        },
      });
      return projects;
    } catch (error: any) {
      throw new Error("Erro ao listar projetos");
    }
  }
}
