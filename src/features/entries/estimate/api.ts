import { EstimateRequestBody } from "@/features/reservation/common/availability/types/estimateRequestBody";

export const postEstimate = async (estimateRequestBody: EstimateRequestBody) => {
    const response = await fetch("/api/reservations/estimate", {
        method: "POST",
        body: JSON.stringify(estimateRequestBody),
    });

    if (!response.ok) {
        throw new Error(`Failed to post estimate: ${response.status}`);
    }

    return response.json();
};
