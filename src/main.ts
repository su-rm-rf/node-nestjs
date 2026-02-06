import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { CorsOptions } from '@nestjs/common/interfaces/external/cors-options.interface';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const corsOptions: CorsOptions = {
    origin: ['http://localhost:5173'], // 允许的源列表，也可以设置为 true 来允许所有源
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE', // 支持的 HTTP 方法
    preflightContinue: false, // 设置为 false 可避免额外的 OPTIONS 请求
    optionsSuccessStatus: 200, // 一些客户端要求 204
    credentials: true, // 支持 cookies 等凭证
  };

  app.enableCors(corsOptions)

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
