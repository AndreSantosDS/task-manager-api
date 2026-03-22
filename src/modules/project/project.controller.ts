import { Request, Response } from "express";
import { ProjectService } from "./project.service";

type AuthRequest = Request & {
  user?: {
    id: string;
    name: string;
  };
};

export class ProjectController {
  private projectService = new ProjectService();

  // Criar projeto
  create = async (req: Request, res: Response) => {
    const { name } = req.body;

    if (!name) {
      return res
        .status(422)
        .json({ message: "O título do projeto é obrigatório." });
    }

    const authReq = req as AuthRequest;
    if (!authReq.user) {
      return res.status(401).json({ message: "Não autorizado" });
    }

    try {
      const project = await this.projectService.create({
        name,
        userId: authReq.user.id,
      });

      return res
        .status(201)
        .json({ message: "Projeto criado com sucesso!", project });
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  };

  // Listar projetos
  findAll = async (req: Request, res: Response) => {
    const authReq = req as AuthRequest;
    if (!authReq.user) {
      return res.status(401).json({ message: "Não autorizado" });
    }

    try {
      const projects = await this.projectService.findAll({
        userId: authReq.user.id,
      });
      return res.json({ message: "Lista de projetos", projects });
    } catch (error: any) {
      return res.status(500).json({ message: error.message });
    }
  };
}
