export type MypageUserName = {
    firstName: string;
    lastName: string;
};

export type ReservedUserInfo = {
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

export type UserBasicInfo = {
    id: string;
    email: string;
    password: string;
    phoneNumber: string;
    firstName: string;
    lastName: string;
    firstNameKana: string;
    lastNameKana: string;
    gender: string;
    dateOfBirth: string;
    postalCode: string;
    prefectureCode: string;
    prefectureName: string;
    city: string;
    streetAddress: string;
    building: string;
    newsletterFlag: boolean;
    isTwoFactorEnabled: boolean;
    isNotificationEnabled: boolean;
};
