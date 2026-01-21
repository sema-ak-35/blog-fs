import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import cookieParser from 'cookie-parser';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // cors middleware'ini aktif hale getirme
  app.enableCors({
    origin: process.env.FRONTEND_URL || '',
    credentials: true,
  });

  app.use(cookieParser());

  // app seviyesinde validation pipe tanımlama
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    }),
  );
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
