import { Injectable, NestMiddleware, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request, Response, NextFunction } from 'express';
import { Env } from '../../config/env.validation';

@Injectable()
export class BearerAuthMiddleware implements NestMiddleware {
  constructor(private readonly config: ConfigService<Env>) {}

  use(req: Request, _res: Response, next: NextFunction): void {
    const requiredToken = this.config.get('API_BEARER_TOKEN');

    // Auth désactivée si aucun token n'est configuré
    if (!requiredToken) {
      return next();
    }

    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith('Bearer ')) {
      throw new UnauthorizedException('Missing or invalid Authorization header');
    }

    const token = authHeader.slice(7);

    if (token !== requiredToken) {
      throw new UnauthorizedException('Invalid token');
    }

    next();
  }
}
