import { PrismaService } from "src/prisma/prisma.service";
import { CreateSearchDto } from "./dto/create-search.dto";
import { SelectFlightDto } from "./dto/select-flight.dto";
import { CreateBookingDto } from "./dto/create-booking.dto";
export declare class FlightBookingService {
    private readonly prisma;
    constructor(prisma: PrismaService);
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
