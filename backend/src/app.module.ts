import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './modules/auth/auth.module';
import { BlogsModule } from './modules/blogs/blogs.module';
import { AdminModule } from './modules/admin/admin.module';
import { CTFController } from './modules/ctf/ctf.controller';
import { WorkshopsController } from './modules/workshops/workshops.controller';

@Module({
  imports: [
    ConfigModule.forRoot(),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT) || 3306,
      username: process.env.DB_USERNAME || 'root',
      password: process.env.DB_PASSWORD || 'alpha',
      database: process.env.DB_DATABASE || 'vulnhat',
      entities: [__dirname + '/entities/*.entity{.ts,.js}'],
      synchronize: true,
    }),
    AuthModule,
    BlogsModule,
    AdminModule,
  ],
  controllers: [AppController, CTFController, WorkshopsController],
  providers: [AppService],
})
export class AppModule {}