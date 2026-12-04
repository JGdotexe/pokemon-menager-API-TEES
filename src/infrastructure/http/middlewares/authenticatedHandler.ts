import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { UnauthorizedError } from '@domain/errors/unauthorized.error';
import { env } from '@infrastructure/config/env';
import { PrismaTokenRepository } from '@infrastructure/database/prisma/prismaToken.repository';

interface TokenPayload {
  sub: string;
  role: string;
  iat: number;
  exp: number;
}

const tokenRepository = new PrismaTokenRepository();

export const authenticatedHandler = async (
  req: Request,
  _res: Response,
  next: NextFunction,
): Promise<void> => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    throw new UnauthorizedError('Token JWT não fornecido');
  }

  const parts = authHeader.split(' ');
  if (parts.length !== 2 || parts[0] !== 'Bearer') {
    throw new UnauthorizedError('Token JWT malformado');
  }

  const token = parts[1];

  const isInvalidated = await tokenRepository.isTokenInvalidated(token);
  if (isInvalidated) {
    throw new UnauthorizedError('Sessão encerrada. Faça login novamente.');
  }

  try {
    const decoded = jwt.verify(token, env.JWT_SECRET) as TokenPayload;

    req.user = {
      id: decoded.sub,
      role: decoded.role,
    };

    return next();
  } catch {
    throw new UnauthorizedError('Token JWT inválido ou expirado');
  }
};
