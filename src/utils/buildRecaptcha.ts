import { Auth, RecaptchaVerifier } from "firebase/auth";

declare global {
    interface Window {
        recaptchaVerifier?: RecaptchaVerifier;
        FIREBASE_APPCHECK_DEBUG_TOKEN?: boolean;
    }
}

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
