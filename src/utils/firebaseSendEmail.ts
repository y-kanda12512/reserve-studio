// メールを送信する方法
import { app } from "@/libs/FirebaseConfig";
import { createUserWithEmailAndPassword, getAuth, sendEmailVerification } from "firebase/auth";

const actionCodeSettings = {
    url: `${process.env.NEXT_PUBLIC_BASE_URL}/signup/information/`,
    handleCodeInApp: true,
};

export async function sendVerificationEmail(email: string, password: string) {
    const auth = getAuth(app);
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await sendEmailVerification(userCredential.user, actionCodeSettings);
    window.localStorage.setItem("emailForSignIn", email);
}
