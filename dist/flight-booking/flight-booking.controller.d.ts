import { FlightBookingService } from "./flight-booking.service";
import { CreateSearchDto } from "./dto/create-search.dto";
import { SelectFlightDto } from "./dto/select-flight.dto";
import { CreateBookingDto } from "./dto/create-booking.dto";
export declare class FlightBookingController {
    private readonly flightBookingService;
    constructor(flightBookingService: FlightBookingService);
    createSearch(createSearchDto: CreateSearchDto): Promise<{
        searchId: string;
        flights: {
            flightKey: string;
            airline: any;
            departureTime: any;
            stops: any;
            price: number;
            refundable: any;
            fareId: string;
        }[];
    }>;
    selectFlight(dto: SelectFlightDto): Promise<{
        message: string;
    }>;
    createBooking(dto: CreateBookingDto): Promise<{
        bookingId: string;
        status: import(".prisma/client").$Enums.BookingStatus;
        price: number;
    }>;
}
