import { SignupUserData } from "../types/signupUserData";

export const registerUserInDatabase = async (signupUserData: SignupUserData, idToken: string) => {
    try {
        const res = await fetch("/api/users", {
            method: "POST",
            headers: {
                authorization: `${idToken}`,
            },
            body: JSON.stringify(signupUserData),
        });

        if (!res.ok) {
            const errorBody = await res.json().catch(() => ({}));
            console.error("ユーザーデータ登録エラー:", res.status, errorBody);
            throw new Error(`ユーザー登録に失敗しました (status: ${res.status})`);
        }

        return await res.json();
    } catch (error) {
        console.error("ユーザーデータの送信に失敗しました:", error);
        throw error;
    }
};
