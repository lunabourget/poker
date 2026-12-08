
import { Module } from '@nestjs/common';
import { UsersRepository } from './users.repository.js';
import { MeController } from './me.controller.js';
import { User } from './user.entity.js';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [MeController],
  providers: [UsersRepository],
  exports: [UsersRepository],
})
export class UsersModule {}
