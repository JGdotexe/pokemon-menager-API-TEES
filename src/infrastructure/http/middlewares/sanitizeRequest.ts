import { Request, Response, NextFunction } from 'express';

function sanitizeString(value: string): string {
  return value
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/<[^>]+>/g, '')
    .replace(/javascript:/gi, '')
    .replace(/on\w+\s*=/gi, '')
    .trim();
}

function sanitizeObject(target: unknown): unknown {
  if (typeof target === 'string') {
    return sanitizeString(target);
  }

  if (Array.isArray(target)) {
    return target.map(sanitizeObject);
  }

  if (target !== null && typeof target === 'object') {
    const result: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(target)) {
      // Remove chaves com operadores iniciados por $ (prevenção NoSQL injection)
      if (!key.startsWith('$')) {
        result[key] = sanitizeObject(value);
      }
    }
    return result;
  }

  return target;
}

export const sanitizeRequest = (
  req: Request,
  _res: Response,
  next: NextFunction,
): void => {
  if (req.body && typeof req.body === 'object') {
    req.body = sanitizeObject(req.body);
  }

  next();
};
