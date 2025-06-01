import { ApiError, DuplicateUserError } from "@/errors";
import { SignupUserData } from "../../../signup/types/signupUserData";

export const getUser = async (userId: string, qs?: string) => {
    return await fetch(`/api/users/${userId}${qs ? `?${qs}` : ""}`);
};

export const postUser = async (signupUserData: SignupUserData, idToken: string) => {
    try {
        const res = await fetch("/api/users", {
            method: "POST",
            headers: {
                authorization: `${idToken}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify(signupUserData),
        });

        if (!res.ok) {
            const errorBody = await res.json().catch(() => ({} as { error?: string; detail?: string }));

            if (res.status === 409) {
                throw new DuplicateUserError(errorBody.error);
            }
            if (res.status === 500 && typeof errorBody.detail === "string" && errorBody.detail.includes("duplicate key")) {
                throw new DuplicateUserError();
            }
            throw new ApiError(res.status, errorBody.error || `ユーザー登録に失敗しました (status: ${res.status})`);
        }
    } catch (error) {
        console.error("ユーザーデータの送信に失敗しました:", error);
        throw error;
    }
};
