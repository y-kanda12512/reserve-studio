import { cookies } from "next/headers";

export const getIdToken = async () => {
    const cookieStore = await cookies();
    const idToken = cookieStore.get("idToken")?.value;
    const expiresAt = cookieStore.get("tokenExpired")?.value;
    const expiredDate = Date.parse(expiresAt !== undefined ? expiresAt : "");
    const now = Date.now();

    if (idToken && now <= expiredDate) return idToken;

    const refreshToken = cookieStore.get("refreshToken")?.value;
    const res = await fetch(`https://securetoken.googleapis.com/v1/token?key=${process.env.NEXT_PUBLIC_API_KEY}`, {
        method: "post",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            grant_type: "refresh_token",
            refresh_token: refreshToken,
        }),
    });

    const json = await res.json();

    return json.id_token;
};
