export declare class CreateBookingDto {
    searchId: string;
    traveller: {
        name: string;
        email: string;
        phone: string;
        dob?: string;
        gender?: string;
        passport?: string;
    };
}
