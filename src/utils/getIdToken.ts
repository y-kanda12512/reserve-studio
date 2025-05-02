import { cookies } from "next/headers";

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
    const cookieStore = await cookies();
    const idToken = cookieStore.get("idToken")?.value;
    const expiresAt = cookieStore.get("tokenExpired")?.value;
    const now = Date.now();

    // トークンがあって、まだ有効ならそのまま返却
    if (idToken && expiresAt && now < Number(expiresAt)) {
        return idToken;
    }

    //  期限切れ or トークン無し → refreshToken から再発行
    const refreshToken = cookieStore.get("refreshToken")?.value;
    if (!refreshToken) {
        // ログアウト扱いにするか、エラーを投げる
        return undefined;
    }

    const { id_token, expires_in } = await refreshIdToken(refreshToken);

    // 新しいトークンと期限を Cookie に保存
    const newExpiresAt = now + parseInt(expires_in, 10) * 1000;
    cookieStore.set("idToken", id_token, { httpOnly: true, secure: true });
    cookieStore.set("tokenExpired", String(newExpiresAt), { httpOnly: true, secure: true });

    return id_token;
};
