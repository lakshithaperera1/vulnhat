import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CTFEvent } from '../../entities/ctf-event.entity';
import { Tag } from '../../entities/tag.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CTFEvent, Tag])],
  providers: [],
  controllers: [],
  exports: [],
})
export class CtfModule {}