export {};

declare global {
    interface Window {
        recaptchaVerifier?: RecaptchaVerifier;
        FIREBASE_APPCHECK_DEBUG_TOKEN?: boolean;
    }
}
