import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');
  app.enableCors();
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.useGlobalFilters(new HttpExceptionFilter());

  const swaggerConfig = new DocumentBuilder()
    .setTitle('Resume ATS Checker API')
    .setDescription(
      'Modular NestJS API for resume parsing, keyword extraction, and ATS scoring',
    )
    .setVersion('1.0')
    .addTag('Upload', 'File upload endpoints')
    .addTag('Parser', 'PDF and DOCX parsing endpoints')
    .addTag('OCR', 'Image text extraction endpoints')
    .addTag('Keyword Extractor', 'Keyword extraction endpoints')
    .addTag('Scoring', 'ATS scoring endpoints')
    .addTag('Analysis', 'Full ATS analysis workflow')
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api/docs', app, document);

  const port = process.env.PORT ?? 3000;
  await app.listen(port);

  console.log(`Application running on: http://localhost:${port}/api`);
  console.log(`Swagger docs available at: http://localhost:${port}/api/docs`);
}

bootstrap();
