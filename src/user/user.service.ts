import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entity/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  findAll(): Promise<User[]> {
    return this.userRepository.find()
  }

  findOne(id: number): Promise<User | null> {
    return this.userRepository.findOneBy({ id })
  }

  Signin(name: string, password: string): Promise<User | null> {
    return this.userRepository.findOneBy({ name, password })
  }

  async delete(id: number): Promise<void> {
    await this.userRepository.delete(id)
  }

  getHello(): string {
    return 'Hello World!';
  }
}
