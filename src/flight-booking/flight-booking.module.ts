import { Module } from "@nestjs/common";
import { FlightBookingService } from "./flight-booking.service";
import { FlightBookingController } from "./flight-booking.controller";

@Module({
    imports:[],
    providers:[FlightBookingService],
    controllers:[FlightBookingController]
})
export class FlightBookingModule{

}