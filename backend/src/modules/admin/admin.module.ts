import { Module } from '@nestjs/common';
import { AdminController } from './admin.controller';
import { BlogsModule } from '../blogs/blogs.module';

@Module({
  imports: [BlogsModule],
  controllers: [AdminController],
})
export class AdminModule {}