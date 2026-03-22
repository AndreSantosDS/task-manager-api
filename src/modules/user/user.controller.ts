import { Request, Response } from "express";
import { UserService } from "./user.service";
import { createUserToken } from "../middlewares/create-user-token.middleware";

export class UserController {
  private userService = new UserService();

  // Registro
  register = async (req: Request, res: Response) => {
    const { name, email, password, confirmpassword } = req.body;

    // Validações básicas
    if (!name)
      return res.status(422).json({ message: "O nome é obrigatório!" });
    if (!email)
      return res.status(422).json({ message: "O email é obrigatório!" });
    if (!password)
      return res.status(422).json({ message: "A senha é obrigatória!" });
    if (!confirmpassword)
      return res
        .status(422)
        .json({ message: "A confirmação de senha é obrigatória!" });
    if (password !== confirmpassword)
      return res.status(422).json({ message: "As senhas não conferem!" });

    try {
      const user = await this.userService.create({ name, email, password });
      const token = createUserToken(user);

      return res.status(201).json({
        message: "Usuário criado com sucesso!",
        token,
        userId: user.id,
      });
    } catch (error: any) {
      if (error.message === "EMAIL_ALREADY_EXISTS") {
        return res.status(422).json({ message: "Email já existe!" });
      }
      return res
        .status(500)
        .json({ message: "Erro no servidor", error: error.message });
    }
  };

  // Login
  login = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    if (!email)
      return res.status(422).json({ message: "O email é obrigatório!" });
    if (!password)
      return res.status(422).json({ message: "A senha é obrigatória!" });

    try {
      const user = await this.userService.login({ email, password });
      const token = createUserToken(user);

      return res.status(200).json({
        message: "Login realizado com sucesso!",
        token,
        userId: user.id,
      });
    } catch (error: any) {
      return res.status(401).json({ message: error.message });
    }
  };
}
