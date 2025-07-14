import { Auth, signOut } from "firebase/auth";
import { AppRouterInstance } from "next/dist/shared/lib/app-router-context.shared-runtime";
import { destroyCookie } from "nookies";

export const logoutUser = async (auth: Auth, router: AppRouterInstance, redirectPath = "/login") => {
    destroyCookie(null, "userId");
    destroyCookie(null, "idToken");
    destroyCookie(null, "tokenExpired");
    destroyCookie(null, "refreshToken");
    await signOut(auth);

    router.replace(redirectPath);
};
