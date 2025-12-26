export type ReservationValidationErrors = {
    hasOverlap: boolean;
    unitNotDivisible: boolean;
    belowMin: boolean;
    invalidStartMinute: boolean;
};
