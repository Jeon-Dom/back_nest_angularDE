import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
<<<<<<< HEAD
import {ValidationPipe} from "@nestjs/common";
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
=======
<<<<<<< HEAD
import {ValidationPipe} from "@nestjs/common";
>>>>>>> e0c9e510cf0d7a407d4446f49eed957b6c4b6082

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  //class-validator
  app.useGlobalPipes(new ValidationPipe());
<<<<<<< HEAD

  //Swagger
  const config = new DocumentBuilder()
  .setTitle('Cats example')
  .setDescription('The product API description')
  .setVersion('1.0')
  .addTag('product')
  .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);
=======
=======

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
>>>>>>> 322f37d2b650f150bceaf89a1b125fc379456e38
>>>>>>> e0c9e510cf0d7a407d4446f49eed957b6c4b6082
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
