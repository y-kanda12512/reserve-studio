import { Auth, RecaptchaVerifier } from "firebase/auth";

export const buildRecaptcha = async (auth: Auth, containerId: string) => {
    if (window.recaptchaVerifier) {
        return window.recaptchaVerifier;
    }

    window.recaptchaVerifier = new RecaptchaVerifier(auth, containerId, {
        size: "invisible",
    });
    await window.recaptchaVerifier.render();
    return window.recaptchaVerifier;
};
