import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsDateString,
  IsOptional,
  IsInt,
  Min,
  IsIn,
} from 'class-validator';

export class CreateSearchDto {
    @ApiProperty({type: String })
  @IsString()
  source: string;

    @ApiProperty({type: String })
  @IsString()
  destination: string;

  @ApiProperty()
  @IsDateString()
  departureDate: string;

  @ApiProperty()
  @IsOptional()
  @IsDateString()
  returnDate?: string | null;

  @ApiProperty()
  @IsIn(['ONE_WAY', 'ROUND_TRIP'])
  tripType: string;

  @ApiProperty()
  @IsInt()
  @Min(1)
  passengers: number;
}
