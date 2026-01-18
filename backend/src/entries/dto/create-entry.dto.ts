import { IsDateString, IsNotEmpty, IsNumber, Min } from 'class-validator';

export class CreateEntryDto {
  @IsDateString()
  date: string;

  @IsNotEmpty()
  project: string;

  @IsNumber()
  @Min(0.1)
  hours: number;

  @IsNotEmpty()
  description: string;
}
