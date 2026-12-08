import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { INestApplication, ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // registerGlobals(app);
  await app.listen(process.env.PORT ?? 6565);
}
void bootstrap();

export function registerGlobals(app: INestApplication) {
  app.useGlobalPipes(new ValidationPipe({whitelist: true, forbidNonWhitelisted: true}))
}