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
};

export type ProfileData = {
    id: string;
    email: string;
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
    isTwoFactorEnabled: boolean;
    isNotificationEnabled: boolean;
};

export type PatchPofileData = {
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
    isNotificationEnabled: boolean;
    email: string;
};
