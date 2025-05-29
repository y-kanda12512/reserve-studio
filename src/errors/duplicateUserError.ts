import { ApiError } from "./apiError";

export class DuplicateUserError extends ApiError {
    constructor(message = "このユーザー情報は既に登録されています") {
        super(409, message);
        this.name = "DuplicateUserError";
    }
}
