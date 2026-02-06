import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config'
import { TypeOrmModule } from '@nestjs/typeorm'
import { DataSource } from 'typeorm'

import { AppController } from './app.controller';
import { UserModule } from './user/user.module'
import { User } from './user/entity/user.entity'

@Module({
  imports: [ConfigModule.forRoot(), TypeOrmModule.forRoot({
    type: 'mysql',
    host: 'localhost',
    port: 3306,
    username: 'root',
    password: '123456',
    database: 'test',
    entities: [User],
    synchronize: true,
  }), UserModule],
  controllers: [AppController],
})
export class AppModule {
  constructor(private dataSource: DataSource) {}
}
