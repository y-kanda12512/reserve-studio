import { app } from "@/libs/FirebaseConfig";
import { getAuth, sendSignInLinkToEmail } from "firebase/auth";

const actionCodeSettings = {
    url: `${process.env.NEXT_PUBLIC_BASE_URL}/signup/information/`,
    handleCodeInApp: true,
};

export async function sendVerificationEmail(email: string) {
    const auth = getAuth(app);
    await sendSignInLinkToEmail(auth, email, actionCodeSettings);

    window.localStorage.setItem("emailForSignIn", email);
}
