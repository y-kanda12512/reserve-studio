import Cookies from "js-cookie";

const isProd = process.env.NODE_ENV === "production";

// クッキーオプション（本番では secure、開発では false）
const cookieOptions = {
    secure: isProd, // 本番環境のみ HTTPS で送信
    sameSite: "strict" as const,
};

/** ─────────────────────────────────────────────────────────
 *  Firebase SecureToken で refresh_token → id_token を再発行
 *  @param refreshToken ブラウザに保存している refreshToken
 *  @returns { id_token, expires_in } 形式のレスポンス
 * ───────────────────────────────────────────────────────── */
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

/** ─────────────────────────────────────────────────────────
 *  ブラウザ Cookie から idToken を取得
 *    1. 有効な idToken があればそれを返す
 *    2. 有効期限切れなら refreshToken で再発行 → Cookie を更新
 *    3. refreshToken が無ければ undefined を返す（＝未ログイン扱い）
 * ───────────────────────────────────────────────────────── */
export const getIdToken = async (): Promise<string | undefined> => {
    console.group("🔄 getIdToken start");
    // Cookie から現在のトークン情報を取得
    const idToken = Cookies.get("idToken");
    const expiresAt = Cookies.get("tokenExpired");
    const now = Date.now();

    console.log("current idToken:", idToken);
    console.log("expiresAt    :", expiresAt, "now:", now);

    // 現在のトークンがまだ有効ならそのまま返す
    if (idToken && expiresAt && now < Number(expiresAt)) {
        console.log("→ idToken still valid, return it");
        console.groupEnd();

        return idToken;
    }

    // 期限切れ → refreshToken で再発行
    const refreshToken = Cookies.get("refreshToken");
    console.log("refreshToken:", refreshToken);

    if (!refreshToken) {
        console.log("→ no refreshToken, return undefined");
        console.groupEnd();
        return undefined;
    }

    // Firebase へリフレッシュ要求
    console.log("→ refreshing via Firebase API...");
    const { id_token, expires_in } = await refreshIdToken(refreshToken);
    console.log("→ new id_token:", id_token, "expires_in:", expires_in);

    // 新しいトークンを Cookie に保存して返却
    const newExpiresAt = now + parseInt(expires_in, 10) * 1000;
    console.log("→ setting newExpiresAt:", newExpiresAt);

    // フロント JS から書き込むため httpOnly は付けられない
    Cookies.set("idToken", id_token, cookieOptions);
    Cookies.set("tokenExpired", String(newExpiresAt), cookieOptions);

    console.log("→ cookies after set:", {
        idToken: Cookies.get("idToken"),
        tokenExpired: Cookies.get("tokenExpired"),
    });
    console.groupEnd();

    return id_token;
};
