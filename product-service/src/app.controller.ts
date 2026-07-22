import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { MessagePattern } from '@nestjs/microservices';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @MessagePattern('get_products')
  getProducts() {
    return [
      {
        id: 1,
        name: 'Laptop',
        price: 1000,
      },
      {
        id: 2,
        name: 'Phone',
        price: 500,
      },
    ];
  }
}
