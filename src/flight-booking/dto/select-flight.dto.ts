import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class SelectFlightDto {
  @ApiProperty()
  @IsString()
  searchId: string;

  @ApiProperty()
  @IsString()
  flightKey: string;

  @ApiProperty()
  @IsString()
  fareId: string;
}
