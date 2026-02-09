import {
  IsEmail,
  IsObject,
  IsString,
} from 'class-validator';

export class CreateBookingDto {
  @IsString()
  searchId: string;

  @IsObject()
  traveller: {
    name: string;
    email: string;
    phone: string;
    dob?: string;
    gender?: string;
    passport?: string;
  };
}
