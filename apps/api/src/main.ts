import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

let server;

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Setting global prefix
  app.setGlobalPrefix('api');

  await app.init();
  server = app.getHttpServer();
}

bootstrap();

// Export server for Vercel
export default (req, res) => {
  server.emit('request', req, res);
};