import { EstimateRequestBody } from "@/features/reservation/common/availability/types/estimateRequestBody";
import { Estimate } from "./types";

export const postEstimate = async (estimateRequestBody: EstimateRequestBody): Promise<Estimate> => {
    const response = await fetch("/api/reservations/estimate", {
        method: "POST",
        body: JSON.stringify(estimateRequestBody),
    });

    if (!response.ok) {
        throw new Error(`Failed to post estimate: ${response.status}`);
    }

    return response.json();
};
