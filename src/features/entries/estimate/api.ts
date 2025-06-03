import { EstimateRequestBody } from "@/features/reservation/common/availability/types/estimateRequestBody";

export const postEstimate = async (estimateRequestBody: EstimateRequestBody, idToken: string) => {
    try {
        const res = await fetch("/api/reservations/estimate", {
            method: "POST",
            headers: {
                authorization: `${idToken}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify(estimateRequestBody),
        });

        console.log("postEstimateレスポンス結果", res);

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
