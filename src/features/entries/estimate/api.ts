import { EstimateRequestBody } from "@/features/reservation/common/availability/types/estimateRequestBody";

export const postEstimate = async (estimateRequestBody: EstimateRequestBody, idToken: string) => {
    return fetch("/api/reservations/estimate", {
        method: "POST",
        headers: {
            authorization: `${idToken}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify(estimateRequestBody),
    });
};
