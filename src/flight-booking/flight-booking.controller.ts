import { Body, Controller, Post } from "@nestjs/common";
import { FlightBookingService } from "./flight-booking.service";
import { CreateSearchDto } from "./dto/create-search.dto";
import { SelectFlightDto } from "./dto/select-flight.dto";
import { CreateBookingDto } from "./dto/create-booking.dto";

@Controller('api')

export class FlightBookingController{
    constructor(
        private readonly flightBookingService: FlightBookingService
    ){ }


    @Post('/search')
  async createSearch(@Body() createSearchDto: CreateSearchDto) {
    return this.flightBookingService.createSearch(createSearchDto);
  }

  @Post('/select')
  async selectFlight(@Body() dto: SelectFlightDto) {
    return this.flightBookingService.selectFlight(dto);
  }

  @Post('/booking')
  async createBooking(@Body() dto: CreateBookingDto) {
    return this.flightBookingService.createBooking(dto);
  }
}
