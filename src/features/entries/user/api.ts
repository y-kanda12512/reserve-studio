import { DuplicateUserError } from "@/errors";
import { SignupUserData } from "../../signup/types/signupUserData";

export const getUser = async (userId: string, qs?: string) => {
    const response = await fetch(`/api/users/${userId}${qs ? `?${qs}` : ""}`);

    if (response.status === 404) {
        return null;
    }

    if (!response.ok) {
        throw new Error(`Failed to get user: ${response.status}`);
    }

    return response.json();
};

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

export const patchUser = async (userId: string, idToken: string, updates: Record<string, unknown>) => {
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
