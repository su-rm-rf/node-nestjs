import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  stop(): string {
    return '立刻停止访问！';
  }
}
