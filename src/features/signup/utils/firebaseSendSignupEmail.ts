import { Auth, createUserWithEmailAndPassword, sendEmailVerification } from "firebase/auth";

const actionCodeSettings = {
    url: `${process.env.NEXT_PUBLIC_BASE_URL}/signup/information`,
    handleCodeInApp: true,
};

export const sendVerificationEmail = async (email: string, password: string, auth: Auth) => {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await sendEmailVerification(userCredential.user, actionCodeSettings);
    window.localStorage.setItem("emailForSignIn", email);
};
