import { DuplicateUserError } from "@/errors";
import { SignupUserData } from "../../signup/types/signupUserData";
import { buildQueryString } from "@/utils/buildQueryString";
import { MypageUserName, ReservedUserInfo, UserBasicInfo } from "./types";

export const getUserFullName = async (userId: string): Promise<MypageUserName> => {
    const queryString = buildQueryString({ fields: ["firstName", "lastName"] });
    const response = await fetch(`${process.env.API_URL}/users/${userId}?${queryString}`);

    if (!response.ok) {
        throw new Error(`Failed to get user: ${response.status}`);
    }

    return response.json();
};

export const getUserBasicInfo = async (userId: string): Promise<UserBasicInfo> => {
    const queryString = buildQueryString({ fields: ["id", "firstName", "lastName", "firstNameKana", "lastNameKana", "gender", "dateOfBirth", "postalCode", "prefectureCode", "city", "streetAddress", "building", "email", "phoneNumber", "isTwoFactorEnabled", "isNotificationEnabled"] });
    const response = await fetch(`${process.env.API_URL}/users/${userId}?${queryString}`);

    if (!response.ok) {
        throw new Error(`Failed to get user: ${response.status}`);
    }

    return response.json();
};

export const getReservedUserInfo = async (userId: string): Promise<ReservedUserInfo> => {
    const queryString = buildQueryString({ fields: ["id", "firstName", "lastName", "firstNameKana", "lastNameKana", "prefectureName", "city", "streetAddress", "building", "email", "phoneNumber"] });
    const response = await fetch(`${process.env.API_URL}/users/${userId}?${queryString}`);

    if (!response.ok) {
        throw new Error(`Failed to get user: ${response.status}`);
    }

    return response.json();
};

export const getUserInfo = async (userId: string): Promise<UserBasicInfo> => {
    const queryString = buildQueryString({ fields: ["id", "firstName", "lastName", "firstNameKana", "lastNameKana", "gender", "dateOfBirth", "postalCode", "prefectureCode", "city", "streetAddress", "building", "email", "phoneNumber", "isTwoFactorEnabled", "isNotificationEnabled"] });
    const response = await fetch(`${process.env.API_URL}/users/${userId}?${queryString}`);

    if (!response.ok) {
        throw new Error(`Failed to get user: ${response.status}`);
    }

    return response.json();
};

export async function getUserExists(userId: string, idToken: string) {
    const queryString = buildQueryString({ fields: ["id"] });
    const response = await fetch(`/api/users/${userId}?${queryString}`, {
        method: "GET",
        headers: {
            authorization: `${idToken}`,
            "Content-Type": "application/json",
        },
    });

    if (response.status === 404) return null;

    if (!response.ok) {
        throw new Error(`Failed to get user: ${response.status}`);
    }

    return response.json();
}

export const postUser = async (signupUserData: SignupUserData, idToken: string) => {
    const response = await fetch("/api/users", {
        method: "POST",
        headers: {
            authorization: `${idToken}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify(signupUserData),
    });

    if (response.status === 409) {
        throw new DuplicateUserError();
    }

    if (!response.ok) {
        throw new Error(await response.text());
    }
};

export const patchUser = async (userId: string, updates: Record<string, unknown>, idToken: string) => {
    const response = await fetch(`/api/users/${userId}`, {
        method: "PATCH",
        headers: {
            authorization: `${idToken}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify(updates),
    });

    if (!response.ok) {
        throw new Error(`Failed to patch user: ${response.status}`);
    }
};
