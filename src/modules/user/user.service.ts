import bcrypt from "bcrypt";
import { prisma } from "../../config/prisma";

interface CreateUser {
  name: string;
  email: string;
  password: string;
}

interface LoginUser {
  email: string;
  password: string;
}

export class UserService {
  async create(data: CreateUser) {
    const userExists = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (userExists) {
      throw new Error("EMAIL_ALREADY_EXISTS");
    }

    const salt = await bcrypt.genSalt(12);
    const passwordHash = await bcrypt.hash(data.password, salt);

    const user = await prisma.user.create({
      data: {
        name: data.name,
        email: data.email,
        password: passwordHash,
      },
    });

    return user;
  }

  async login(data: LoginUser) {
    try {
      const user = await prisma.user.findUnique({
        where: { email: data.email },
      });

      if (!user) {
        throw new Error("INVALID_CREDENTIALS");
      }

      const passwordValid = await bcrypt.compare(data.password, user.password);

      if (!passwordValid) {
        throw new Error("INVALID_CREDENTIALS");
      }

      const { password, ...userWithoutPassword } = user;
      return userWithoutPassword;
    } catch (error: any) {
      if (error.message === "INVALID_CREDENTIALS") {
        throw new Error("Email ou senha inválidos.");
      }
      throw new Error("Erro ao tentar fazer login.");
    }
  }
}