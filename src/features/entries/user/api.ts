import { DuplicateUserError } from "@/errors";
import { SignupUserData } from "../../signup/types/signupUserData";
import { buildQueryString } from "@/utils/buildQueryString";
import { MypageUserName, ReservedUserInfo, ProfileData } from "./types";
import { ConflictUserError } from "@/errors/userConflictError";

export const getUserFullName = async (userId: string): Promise<MypageUserName> => {
    const queryString = buildQueryString({ fields: ["firstName", "lastName"] });
    const res = await fetch(`${process.env.API_URL}/users/${userId}?${queryString}`);

    if (!res.ok) {
        throw new Error(`Failed to get user: ${res.status}`);
    }

    return res.json();
};

export const getUserBasicProfile = async (userId: string): Promise<ProfileData> => {
    const queryString = buildQueryString({ fields: ["id", "email", "phoneNumber", "firstName", "lastName", "firstNameKana", "lastNameKana", "gender", "dateOfBirth", "postalCode", "prefectureCode", "prefectureName", "city", "streetAddress", "building", "isTwoFactorEnabled", "isNotificationEnabled"] });
    const res = await fetch(`${process.env.API_URL}/users/${userId}?${queryString}`);

    if (!res.ok) {
        throw new Error(`Failed to get user: ${res.status}`);
    }

    return res.json();
};

export const getReservedUserInfo = async (userId: string): Promise<ReservedUserInfo> => {
    const queryString = buildQueryString({ fields: ["id", "firstName", "lastName", "firstNameKana", "lastNameKana", "prefectureName", "city", "streetAddress", "building", "email", "phoneNumber"] });
    const res = await fetch(`${process.env.API_URL}/users/${userId}?${queryString}`);

    if (!res.ok) {
        throw new Error(`Failed to get user: ${res.status}`);
    }

    return res.json();
};

export async function getUserExists(userId: string, idToken: string) {
    const queryString = buildQueryString({ fields: ["id"] });
    const res = await fetch(`/api/users/${userId}?${queryString}`, {
        method: "GET",
        headers: {
            authorization: `${idToken}`,
            "Content-Type": "application/json",
        },
    });

    if (res.status === 404) return null;

    if (!res.ok) {
        throw new Error(`Failed to get user: ${res.status}`);
    }

    return res.json();
}

export const postUser = async (signupUserData: SignupUserData, idToken: string) => {
    const res = await fetch("/api/users", {
        method: "POST",
        headers: {
            authorization: `${idToken}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify(signupUserData),
    });

    if (res.status === 409) {
        throw new DuplicateUserError();
    }

    if (!res.ok) {
        throw new Error(await res.text());
    }
};

export const patchUser = async (userId: string, updates: Record<string, unknown>, idToken: string) => {
    const res = await fetch(`/api/users/${userId}`, {
        method: "PATCH",
        headers: {
            authorization: `${idToken}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify(updates),
    });

    if (!res.ok) {
        throw new Error(`Failed to patch user: ${res.status}`);
    }
};

export const deleteUser = async (userId: string, idToken: string) => {
    const res = await fetch(`/api/users/${userId}`, {
        method: "DELETE",
        headers: {
            authorization: `${idToken}`,
        },
    });

    if (res.status === 409) {
        throw new ConflictUserError();
    }

    if (!res.ok) {
        throw new Error(`Failed to delete user: ${res.status}`);
    }
};
