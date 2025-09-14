import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Workshop } from '../../entities/workshop.entity';
import { Category } from '../../entities/category.entity';
import { Tag } from '../../entities/tag.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Workshop, Category, Tag])],
  providers: [],
  controllers: [],
  exports: [],
})
export class WorkshopsModule {}