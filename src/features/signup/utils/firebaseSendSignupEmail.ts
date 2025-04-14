import { Auth, sendSignInLinkToEmail } from "firebase/auth";

const actionCodeSettings = {
    url: `${process.env.NEXT_PUBLIC_BASE_URL}/signup/information`,
    handleCodeInApp: true,
};

export const sendVerificationEmail = async (email: string, auth: Auth) => {
    await sendSignInLinkToEmail(auth, email, actionCodeSettings);
    window.localStorage.setItem("emailForSignIn", email);
};
