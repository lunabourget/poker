import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { PartyTablesController } from './party_tables/party_tables.controller';
import { PartyTablesService } from './party_tables/party_tables.service';
import { DeckService } from './deck/deck.service';
import { CreateTablesDto } from './party_tables/create-tables.dto';
import { AuthenticationModule } from '@nestjs/authentication';
import { AuthModule } from './auth/auth.module.js';
import { UsersModule } from './users/users.module.js';
import {TypeOrmModule} from '@nestjs/typeorm';
import { UserEntity } from './users/user.entity';

@Module({
  imports: [
    ConfigModule.forRoot(), 
    TypeOrmModule.forRoot({
    type: "better-sqlite3",
    database: "db.sqlite",
    entities: [UserEntity],
    synchronize: true,
    autoLoadEntities: true
  }),
    AuthenticationModule.forRoot({
      session: {
        absoluteTtl: '14d',
        idleTtl: '3d'
      },
      accessToken: {
      key: process.env.JWT_SECRET!,
      issuer: 'https://api.example.com',
      audience: 'mobile-app',
      ttl: '6h',
      },
    }),
    UsersModule,
    AuthModule,
  ],
  controllers: [
    AppController, 
    PartyTablesController
  ],
  providers: [
    AppService,
    PartyTablesService,
    DeckService,
    CreateTablesDto,
  ]
  
})
export class AppModule {}