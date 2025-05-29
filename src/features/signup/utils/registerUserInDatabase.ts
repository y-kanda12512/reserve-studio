import { ApiError, DuplicateUserError } from "@/errors";
import { SignupUserData } from "../types/signupUserData";

export const registerUserInDatabase = async (signupUserData: SignupUserData, idToken: string) => {
    try {
        const res = await fetch("/api/users", {
            method: "POST",
            headers: {
                authorization: `${idToken}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify(signupUserData),
        });

        const errorBody = await res.json().catch(() => ({} as Error));

        if (!res.ok) {
            if (res.status === 409) {
                throw new DuplicateUserError(errorBody.error);
            }
            if (res.status === 500 && typeof errorBody.detail === "string" && errorBody.detail.includes("duplicate key")) {
                throw new DuplicateUserError();
            }
            throw new ApiError(res.status, errorBody.error || `ユーザー登録に失敗しました (status: ${res.status})`);
        }

        return await res.json();
    } catch (error) {
        console.error("ユーザーデータの送信に失敗しました:", error);
        throw error;
    }
};
