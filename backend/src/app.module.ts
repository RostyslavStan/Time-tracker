import { Module } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';
import { EntriesModule } from './entries/entries.module';

@Module({
  providers: [PrismaService],
  exports: [PrismaService],
  imports: [EntriesModule],
})
export class AppModule {}
