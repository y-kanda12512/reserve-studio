import { ApiError } from "./apiError";

export class ConflictUserError extends ApiError {
    constructor(message = "未処理の予約があるため、このユーザーを削除できません。予約をキャンセルしてから、もう一度お試しください。") {
        super(409, message);
        this.name = "ConflictUserError";
    }
}
