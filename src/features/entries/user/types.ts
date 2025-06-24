export type ReservationUserInfo = {
    id: string;
    firstName: string;
    lastName: string;
    firstNameKana: string;
    lastNameKana: string;
    prefectureName: string;
    city: string;
    streetAddress: string;
    building: string;
    email: string;
    phoneNumber: string;
    stripeCustomerId: string | null;
};
