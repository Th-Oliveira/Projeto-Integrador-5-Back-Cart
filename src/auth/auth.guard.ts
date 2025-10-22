import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly configService: ConfigService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    const token = request.cookies['access_token'];

    if (!token) {
      throw new UnauthorizedException('Authentication token not found');
    }

    const secret = this.configService.get<string>('JWT_SECRET');
    if (!secret) {
      // This is a server configuration error, but we throw Unauthorized for security.
      throw new UnauthorizedException('Internal server configuration error.');
    }

    try {
      const payload = jwt.verify(token, secret);
      request['user'] = payload; // Anexando o payload do usuário à requisição
    } catch {
      throw new UnauthorizedException('Invalid or expired token');
    }

    return true;
  }
}
