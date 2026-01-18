import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEntryDto } from './dto/create-entry.dto';

@Injectable()
export class EntriesService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateEntryDto) {
    const date = new Date(dto.date);

    const total = await this.prisma.entry.aggregate({
      _sum: { hours: true },
      where: { date },
    });

    const current = total._sum.hours ?? 0;

    if (current + dto.hours > 24) {
      throw new BadRequestException('Maximum 24 hours per day exceeded');
    }

    return this.prisma.entry.create({
      data: {
        date,
        project: dto.project,
        hours: dto.hours,
        description: dto.description,
      },
    });
  }

  async findAll() {
    return this.prisma.entry.findMany({
      orderBy: { date: 'desc' },
    });
  }
}
