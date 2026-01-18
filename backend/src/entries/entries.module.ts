import { Module } from '@nestjs/common';
import { EntriesController } from './entries.controller';
import { EntriesService } from './service';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  controllers: [EntriesController],
  providers: [EntriesService, PrismaService],  
})
export class EntriesModule {}
