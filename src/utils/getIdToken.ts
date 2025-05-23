import Cookies from "js-cookie";

const refreshIdToken = async (refreshToken: string): Promise<{ id_token: string; expires_in: string }> => {
    const res = await fetch(`https://securetoken.googleapis.com/v1/token?key=${process.env.NEXT_PUBLIC_APIKEY}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            grant_type: "refresh_token",
            refresh_token: refreshToken,
        }),
    });

    if (!res.ok) throw new Error("トークン再発行に失敗しました");
    return res.json();
};

export const getIdToken = async (): Promise<string | undefined> => {
    const idToken = Cookies.get("idToken");
    const expiresAt = Cookies.get("tokenExpired");
    const now = Date.now();

    if (idToken && expiresAt && now < Number(expiresAt)) {
        return idToken;
    }

    const refreshToken = Cookies.get("refreshToken");
    if (!refreshToken) return undefined;

    const { id_token, expires_in } = await refreshIdToken(refreshToken);

    const newExpiresAt = now + parseInt(expires_in, 10) * 1000;

    // クッキーを再セット（httpOnly は付けられない）
    Cookies.set("idToken", id_token, { secure: true, sameSite: "strict" });
    Cookies.set("tokenExpired", String(newExpiresAt), { secure: true, sameSite: "strict" });

    return id_token;
};
