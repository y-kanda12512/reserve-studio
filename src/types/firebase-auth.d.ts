import "firebase/auth";

declare module "firebase/auth" {
    interface User {
        refreshToken: string;
    }
}
