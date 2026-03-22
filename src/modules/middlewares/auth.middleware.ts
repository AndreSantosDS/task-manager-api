import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

type TokenPayload = {
  id: string;
  name: string;
};

export function authMiddleware(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const authHeader = req.headers.authorization;

  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res
      .status(401)
      .json({ message: 'Acesso negado! Token não fornecido.' });
  }

  try {
    const verified = jwt.verify(
      token,
      process.env.JWT_SECRET as string
    ) as TokenPayload;

    // 👇 adiciona o user na request
    (req as any).user = verified;

    next();
  } catch (err) {
    return res.status(400).json({ message: 'Token inválido!' });
  }
}