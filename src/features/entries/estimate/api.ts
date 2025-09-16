import { EstimateRequestBody } from "@/features/reservation/common/availability/types/estimateRequestBody";
import { Estimate } from "./types";

export const postEstimate = async (estimateRequestBody: EstimateRequestBody): Promise<Estimate> => {
    const res = await fetch("/api/reservations/estimate", {
        method: "POST",
        body: JSON.stringify(estimateRequestBody),
    });

    if (!res.ok) {
        throw new Error(`Failed to post estimate: ${res.status}`);
    }

    return res.json();
};
