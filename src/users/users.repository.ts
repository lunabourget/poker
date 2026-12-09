
import { randomUUID } from 'node:crypto';
import { Injectable } from '@nestjs/common';
import type { User } from './user.js';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from './user.entity.js';

interface UserRow extends User {
  passwordHash: string | null;
}

/**
 * In-memory stand-in for your data layer (Prisma, Drizzle, TypeORM, ...).
 * Only `User` objects leave this class: password hashes stay inside.
 */
@Injectable()
export class UsersRepository {
  constructor(
    @InjectRepository(UserEntity)
    private readonly repository: Repository<UserEntity>,
  ) {}

  async create(
  email: string,
  {
    passwordHash = null,
    emailVerified = false,
  }: {
    passwordHash?: string | null;
    emailVerified?: boolean;
  } = {},
  ): Promise<User> {
    const entity = this.repository.create({
      id: randomUUID(),
      email: normalize(email),
      emailVerified,
      passwordHash,
      candies: 1000,
    });

    const saved = await this.repository.save(entity);
    return toUser(saved);
  }

  async findById(id: string): Promise<User | null> {
    const entity = await this.repository.findOne({
    where: { id },
    });
      return entity ? toUser(entity) : null;
  }

  async findByEmail(email: string): Promise<User | null> {
  const entity = await this.repository.findOne({
    where: { email: normalize(email) },
  });

    return entity ? toUser(entity) : null;
  }

  /** For password sign-in only. */
  async findCredentials(
  email: string,
  ): Promise<{ user: User; passwordHash: string | null } | null> {
    const entity = await this.repository.findOne({
      where: { email: normalize(email) },
    });

    if (!entity) {
      return null;
    }

    return {
      user: toUser(entity),
      passwordHash: entity.passwordHash,
    };
  }

  async updatePasswordHash(
  id: string,
  passwordHash: string,
  ): Promise<void> {
    await this.repository.update({ id }, { passwordHash });
  }

  async updateEmail(
  id: string,
  email: string,
  ): Promise<User | null> {
    await this.repository.update(
      { id },
      {
        email: normalize(email),
        emailVerified: false,
      },
    );

  return this.findById(id);
  }
  
  async markEmailVerified(
    id: string,
    email: string,
  ): Promise<boolean> {
    const entity = await this.repository.findOne({
      where: {
        id,
        email: normalize(email),
      },
    });

    if (!entity) {
      return false;
    }

    await this.repository.update(
      { id },
      { emailVerified: true },
    );

    return true;
  }

}

// As the package passes addresses to handlers: an accent typed as two code points matches the stored one.
const normalize = (email: string) => email.trim().normalize('NFC').toLowerCase();
const toUser = (
  entity: UserEntity,
): User => ({
  id: entity.id,
  email: entity.email,
  emailVerified: entity.emailVerified,
});
