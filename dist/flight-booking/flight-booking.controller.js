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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FlightBookingController = void 0;
const common_1 = require("@nestjs/common");
const flight_booking_service_1 = require("./flight-booking.service");
const create_search_dto_1 = require("./dto/create-search.dto");
const select_flight_dto_1 = require("./dto/select-flight.dto");
const create_booking_dto_1 = require("./dto/create-booking.dto");
let FlightBookingController = class FlightBookingController {
    flightBookingService;
    constructor(flightBookingService) {
        this.flightBookingService = flightBookingService;
    }
    async createSearch(createSearchDto) {
        return this.flightBookingService.createSearch(createSearchDto);
    }
    async selectFlight(dto) {
        return this.flightBookingService.selectFlight(dto);
    }
    async createBooking(dto) {
        return this.flightBookingService.createBooking(dto);
    }
};
exports.FlightBookingController = FlightBookingController;
__decorate([
    (0, common_1.Post)('/search'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_search_dto_1.CreateSearchDto]),
    __metadata("design:returntype", Promise)
], FlightBookingController.prototype, "createSearch", null);
__decorate([
    (0, common_1.Post)('/select'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [select_flight_dto_1.SelectFlightDto]),
    __metadata("design:returntype", Promise)
], FlightBookingController.prototype, "selectFlight", null);
__decorate([
    (0, common_1.Post)('/booking'),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_booking_dto_1.CreateBookingDto]),
    __metadata("design:returntype", Promise)
], FlightBookingController.prototype, "createBooking", null);
exports.FlightBookingController = FlightBookingController = __decorate([
    (0, common_1.Controller)('api'),
    __metadata("design:paramtypes", [flight_booking_service_1.FlightBookingService])
], FlightBookingController);
//# sourceMappingURL=flight-booking.controller.js.map