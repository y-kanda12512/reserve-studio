import { ReservationPostData } from "./types";

export const getReservations = async (roomId: string, qs?: string) => {
    try {
        const res = await fetch(`/api/rooms/${roomId}/reservations${qs ? `?${qs}` : ""}`);

        if (!res.ok) {
            throw new Error(`Failed to fetch reservations: ${res.status}`);
        }

        const data = await res.json();
        return data;
    } catch (error: unknown) {
        console.error("都道府県データの取得に失敗しました:", error);
        throw error;
    }
};

export const postReservation = async (reservationPostData: ReservationPostData, roomId: string, idToken: string) => {
    try {
        const res = await fetch(`/api/rooms/${roomId}/reservations`, {
            method: "POST",
            headers: {
                authorization: `${idToken}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify(reservationPostData),
        });

        console.log("reservationsPostレスポンス結果", res);

        if (!res.ok) {
            const errorBody = await res.json().catch(() => ({}));
            console.error("予約情報送信エラー:", res.status, errorBody);
            throw new Error(`予約情報送信に失敗しました (status: ${res.status})`);
        }

        return await res.json();
    } catch (error) {
        console.error("予約情報送信に失敗しました:", error);
        throw error;
    }
};

export const patchReservation = async (reservationId: string, idToken: string, updates: Record<string, unknown>) => {
    try {
        const res = await fetch(`/api/reservations/${reservationId}`, {
            method: "PATCH",
            headers: {
                authorization: `${idToken}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify(updates),
        });

        // if (!res.ok) {
        //     throw new Error(`Failed to patch user: ${res.status}`);
        // }

        if (!res.ok) {
            const text = await res.text(); // ← ここで一度だけ body を読む
            let errorDetail: string;

            try {
                // 外部 API が JSON を返しているならパースしてオブジェクトとして扱う
                const json = JSON.parse(text);
                errorDetail = JSON.stringify(json);
            } catch {
                // JSON としてパースできなかったら、生のテキストをそのままエラー内容とする
                errorDetail = text;
            }

            throw new Error(`PATCH failed (${res.status}): ${errorDetail}`);
        }
    } catch (error: unknown) {
        // ここで error.message に "PATCH failed (400): {...外部 API のエラー内容...}" のように入る
        console.error("予約のキャンセルに失敗しました:", error);
        alert(error instanceof Error ? `キャンセルできませんでした。\n${error.message}` : "キャンセルに失敗しました。");
    }
};

export const getUserReservations = async (userId: string, qs: string) => {
    try {
        const res = await fetch(`/api/users/${userId}/reservations${qs ? `?${qs}` : ""}`);

        if (!res.ok) {
            throw new Error(`Failed to fetch reserved reservations: ${res.status}`);
        }

        const data = await res.json();
        return data;
    } catch (error: unknown) {
        console.error("予約済みデータ取得に失敗しました:", error);
        throw error;
    }
};
