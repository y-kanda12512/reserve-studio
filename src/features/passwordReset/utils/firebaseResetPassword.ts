import { Auth, sendPasswordResetEmail } from "firebase/auth";

const actionCodeSettings = {
    url: `${process.env.NEXT_PUBLIC_BASE_URL}/login`,
    handleCodeInApp: true,
};

export const triggerPasswordResetEmail = async (email: string, auth: Auth) => {
    await sendPasswordResetEmail(auth, email, actionCodeSettings);
    window.localStorage.setItem("passwordResetEmail", email);
};
