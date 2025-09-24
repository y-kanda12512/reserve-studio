import { ApiError } from "./apiError";

export class ReservationAlreadyExistsError extends ApiError {
    constructor(message = "選択された時間はすでにご予約が入っています。他の時間帯をご利用ください。") {
        super(409, message);
        this.name = "ReservationAlreadyExistsError";
    }
}
