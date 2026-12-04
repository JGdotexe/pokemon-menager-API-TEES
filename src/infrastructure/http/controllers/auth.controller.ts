import { Request, Response } from 'express';
import { CreateTrainerUseCase } from '@application/useCases/createTrainer';
import { AuthenticateTrainerUseCase } from '@application/useCases/authenticateTrainer';
import { RefreshTokenUseCase } from '@application/useCases/refreshToken';
import { ITokenRepository } from '@domain/repositories/token.repository';

export class AuthController {
  constructor(
    private createTrainerUseCase: CreateTrainerUseCase,
    private authenticateTrainerUseCase: AuthenticateTrainerUseCase,
    private refreshTokenUseCase: RefreshTokenUseCase,
    private tokenRepository: ITokenRepository,
  ) {}

  async register(req: Request, res: Response): Promise<Response> {
    const { name, email, city, password } = req.body;

    const trainer = await this.createTrainerUseCase.execute({
      name,
      email,
      city,
      password,
    });

    return res.status(201).json({
      message: 'Treinador cadastrado com sucesso!',
      data: trainer.toJSON(),
    });
  }

  async login(req: Request, res: Response): Promise<Response> {
    const { email, password } = req.body;

    const result = await this.authenticateTrainerUseCase.execute({
      email,
      password,
    });

    return res.status(200).json(result);
  }

  async refreshToken(req: Request, res: Response): Promise<Response> {
    const { refreshToken } = req.body;

    const result = await this.refreshTokenUseCase.execute({ refreshToken });

    return res.status(200).json(result);
  }

  async logout(req: Request, res: Response): Promise<Response> {
    const authHeader = req.headers.authorization;
    if (authHeader) {
      const [, token] = authHeader.split(' ');
      if (token) {
        await this.tokenRepository.invalidateToken(token, 900);
      }
    }

    return res.status(200).json({ message: 'Sessão encerrada com sucesso!' });
  }
}
