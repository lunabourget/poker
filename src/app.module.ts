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
import { FileTemplateEngine, LogMailTransport, MailModule, SmtpTransport } from '@nestjs/mail';
import { join } from 'node:path';
import {TypeOrmModule} from '@nestjs/typeorm';
import { User } from './users/user.entity';


@Module({
  imports: [TypeOrmModule.forRoot({
    type: "better-sqlite3",
    database: "db.sqlite",
    entities: [User],
    synchronize: true,
    autoLoadEntities: true
  }),MailModule.forRootAsync({
      useFactory: () => ({
        transport: process.env.SMTP_URL ? new SmtpTransport({ url: process.env.SMTP_URL }) : new LogMailTransport(),
        templates: new FileTemplateEngine({ dir: join(__dirname, 'mail/templates') }),
        from: 'Accounts <accounts@example.com>',
        emailVerification: { url: `${process.env.APP_URL}/verify-email` },
        passwordReset: { url: `${process.env.APP_URL}/reset-password` },
      }),
    }),
    ConfigModule.forRoot(), 
    AuthenticationModule.forRoot({
      session: {
        absoluteTtl: '14d',
        idleTtl: '3d'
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