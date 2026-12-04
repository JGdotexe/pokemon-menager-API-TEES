import { TrainerRole } from '@domain/entities/trainer';

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    export interface Request {
      user?: {
        id: string;
        role: TrainerRole | string;
      };
    }
  }
}
