export type EstimateRequestBody = {
    storeId: string;
    roomId: string;
    startTime?: string;
    endTime?: string;
    participantCount: number;
};
