import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "src/prisma/prisma.service";
import { CreateSearchDto } from "./dto/create-search.dto";
import * as fs from 'fs';
import * as path from 'path';
import { SelectFlightDto } from "./dto/select-flight.dto";
import { CreateBookingDto } from "./dto/create-booking.dto";

@Injectable()

export class FlightBookingService{
    constructor(
        private readonly prisma: PrismaService
    ){}


     async createSearch(createSearchDto: CreateSearchDto) {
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

    const filePath = path.join(
      __dirname,
      '..',
      '..',
      'data',
      'flights.json',
    );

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


  async selectFlight(dto: SelectFlightDto) {
    const { searchId, flightKey, fareId } = dto;

    const search = await this.prisma.search.findUnique({
      where: { id: searchId },
    });

    if (!search) {
      throw new NotFoundException('Search not found');
    }

    const filePath = path.join(
      __dirname,
      '..',
      '..',
      'data',
      'flights.json',
    );

    const rawData = await fs.promises.readFile(filePath, 'utf-8');
    const flightJson = JSON.parse(rawData);

    const journeyKey = Object.keys(flightJson.result.journeys)[0];
    const sectorKey = flightJson.result.journeys[journeyKey].sector;
    const sectorFlights = flightJson.result.sectors[sectorKey];

    const flight = sectorFlights[flightKey];

    if (!flight) {
      throw new NotFoundException('Flight not found');
    }

    const selectedFare = flight.fares.find(
      (fare) =>
        `${fare.fareGroup}-${fare.fareIdentifiers.cabinType}` === fareId,
    );

    if (!selectedFare) {
      throw new NotFoundException('Fare not found');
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


  async createBooking(dto: CreateBookingDto) {
    const { searchId, traveller } = dto;

    const selectedFlight = await this.prisma.selectedFlight.findUnique({
      where: { searchId },
    });

    if (!selectedFlight) {
      throw new NotFoundException('No selected flight found for this search');
    }

    const fareData: any = selectedFlight.fareData;

    const price = Number(
      fareData?.price?.pricePerAdult
    );

    if (!price) {
      throw new BadRequestException('Invalid fare price');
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

}