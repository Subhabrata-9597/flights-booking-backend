"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FlightBookingService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const fs = require("fs");
const path = require("path");
let FlightBookingService = class FlightBookingService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createSearch(createSearchDto) {
        const search = await this.prisma.search.create({
            data: {
                source: createSearchDto.source,
                destination: createSearchDto.destination,
                departureDate: new Date(createSearchDto.departureDate),
                returnDate: createSearchDto.returnDate
                    ? new Date(createSearchDto.returnDate)
                    : null,
                tripType: createSearchDto.tripType,
                passengers: createSearchDto.passengers,
            },
        });
        const filePath = path.join(__dirname, '..', '..', 'data', 'flights.json');
        const rawData = fs.readFileSync(filePath, 'utf-8');
        const flightJson = JSON.parse(rawData);
        const journeyKey = Object.keys(flightJson.result.journeys)[0];
        const sectorKey = flightJson.result.journeys[journeyKey].sector;
        const sectorFlights = flightJson.result.sectors[sectorKey];
        const flights = Object.keys(sectorFlights).map((flightKey) => {
            const flight = sectorFlights[flightKey];
            return {
                flightKey,
                airline: flight.otherDetails.airline[0],
                departureTime: flight.otherDetails.departureTime,
                stops: flight.otherDetails.totalStops,
                price: Number(flight.otherDetails.lowestPrice),
                refundable: flight.fares[0]?.refundable ?? false,
                fareId: `${flight.fares[0].fareGroup}-${flight.fares[0].fareIdentifiers.cabinType}`,
            };
        });
        return {
            searchId: search.id,
            flights,
        };
    }
    async selectFlight(dto) {
        const { searchId, flightKey, fareId } = dto;
        const search = await this.prisma.search.findUnique({
            where: { id: searchId },
        });
        if (!search) {
            throw new common_1.NotFoundException('Search not found');
        }
        const filePath = path.join(__dirname, '..', '..', 'data', 'flights.json');
        const rawData = await fs.promises.readFile(filePath, 'utf-8');
        const flightJson = JSON.parse(rawData);
        const journeyKey = Object.keys(flightJson.result.journeys)[0];
        const sectorKey = flightJson.result.journeys[journeyKey].sector;
        const sectorFlights = flightJson.result.sectors[sectorKey];
        const flight = sectorFlights[flightKey];
        if (!flight) {
            throw new common_1.NotFoundException('Flight not found');
        }
        const selectedFare = flight.fares.find((fare) => `${fare.fareGroup}-${fare.fareIdentifiers.cabinType}` === fareId);
        if (!selectedFare) {
            throw new common_1.NotFoundException('Fare not found');
        }
        await this.prisma.selectedFlight.upsert({
            where: { searchId },
            update: {
                flightKey,
                fareId,
                flightData: flight,
                fareData: selectedFare,
            },
            create: {
                searchId,
                flightKey,
                fareId,
                flightData: flight,
                fareData: selectedFare,
            },
        });
        return {
            message: 'Flight selected successfully',
        };
    }
    async createBooking(dto) {
        const { searchId, traveller } = dto;
        const selectedFlight = await this.prisma.selectedFlight.findUnique({
            where: { searchId },
        });
        if (!selectedFlight) {
            throw new common_1.NotFoundException('No selected flight found for this search');
        }
        const fareData = selectedFlight.fareData;
        const price = Number(fareData?.price?.pricePerAdult);
        if (!price) {
            throw new common_1.BadRequestException('Invalid fare price');
        }
        const booking = await this.prisma.booking.create({
            data: {
                searchId,
                traveller,
                price,
                status: 'CONFIRMED',
            },
        });
        return {
            bookingId: booking.id,
            status: booking.status,
            price: booking.price,
        };
    }
};
exports.FlightBookingService = FlightBookingService;
exports.FlightBookingService = FlightBookingService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], FlightBookingService);
//# sourceMappingURL=flight-booking.service.js.map