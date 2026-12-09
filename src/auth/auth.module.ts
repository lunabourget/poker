
import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module.js';
import { AuthController } from './auth.controller.js';
import { CredentialsService } from './credentials.service.js';
import { SessionAuth } from './session-auth.provider.js';
import { JwtAuth } from './jwt-auth.provider.js';
import { TokensController } from './tokens.controller.js';
import { EmailVerificationController } from './email-verification.controller.js';
import { PasswordResetController } from './password-reset.controller.js';

@Module({
  imports: [UsersModule],
  controllers: [
  AuthController,
  EmailVerificationController,
  PasswordResetController,
  TokensController,
  ],

  providers: [
  SessionAuth,
  JwtAuth,
  CredentialsService,
  ],

})
export class AuthModule {}
