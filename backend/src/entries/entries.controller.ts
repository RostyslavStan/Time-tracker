import { Body, Controller, Get, Post } from '@nestjs/common';
import { EntriesService } from './service';
import { CreateEntryDto } from './dto/create-entry.dto';

@Controller('entries')
export class EntriesController {
  constructor(private readonly service: EntriesService) {}

  @Post()
  create(@Body() dto: CreateEntryDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }
}
