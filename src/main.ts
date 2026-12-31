import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { DataResponseInterceptor } from './common/interceptors/data-response.interceptor.js';
import { NestExpressApplication } from '@nestjs/platform-express';
import path from 'path';
import helmet from 'helmet';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.use(helmet());
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, //if client set extra keys that are not exist in our DTO then controller will not receive those extra keys at all
      forbidNonWhitelisted: true, //if client set extra keys that are not exist in our DTO object we throw error
      transform: true,
      transformOptions: {
        enableImplicitConversion: true, //now if from client we pass ?page=1 as url query type is string but if in server we define page in DTO as number then automatically it will convert from string to number
      },
    }),
  );

  /** Swagger Documentation */
  const swaggerConfig = new DocumentBuilder()
    .setVersion('1.0')
    .setTitle('NestJS API')
    .setDescription('API documentation for NestJS application')
    .setTermsOfService('http://example.com/terms')
    .setLicense('MIT License', 'MIT License URL')
    .addServer('http://localhost:3000', 'Local Server')
    .addServer('http://example.com', 'Production Server')
    .build();
  const swaggerDocument = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api', app, swaggerDocument);

  app.useStaticAssets(path.join(process.cwd(), 'public')); //set static folder ... const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.enableCors();
  await app.listen(process.env.PORT ?? 3000);
}

await bootstrap();
