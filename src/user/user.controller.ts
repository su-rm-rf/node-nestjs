import { Body, Controller, Get, Post } from '@nestjs/common';
import { UserService } from './user.service';
import { User } from './entity/user.entity';
import type { UserDTO } from './dto/userDTO';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('list')
  findAll(): Promise<User[]> {
    return this.userService.findAll()
  }

  @Get(':id')
  findOne(id: number): Promise<User | null> {
    return this.userService.findOne(id)
  }
  
  @Post('signin')
  Signin(@Body() userDto: UserDTO): Promise<User | null> {
    return this.userService.Signin(userDto.name, userDto.password)
  }

  @Post('delete/:id')
  async remove(id: number): Promise<void> {
    await this.userService.delete(id)
  }

  @Get()
  getHello(): string {
    return this.userService.getHello();
  }
}
