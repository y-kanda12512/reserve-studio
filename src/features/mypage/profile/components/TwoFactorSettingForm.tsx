"use client";

import { Button } from "@/components/elements/button";
import { app } from "@/libs/firebaseConfig";
import { buildRecaptcha } from "@/utils/buildRecaptcha";
import { toE164Japan } from "@/utils/toE164";
import { getAuth, PhoneAuthProvider } from "firebase/auth";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { z } from "zod";

export default function TwoFactorSettingForm() {
    const auth = getAuth(app);
    const router = useRouter();
    const [phone, setPhone] = useState("");
    const [err, setErr] = useState("");
    const [isValid, setIsValid] = useState(false);

    const phoneNumberSchema = z
        .string()
        .regex(/^\d{10,11}$/, "有効な電話番号を入力してください");

    useEffect(() => {
        const parsed = phoneNumberSchema.safeParse(phone);
        setIsValid(parsed.success);
        if (!parsed.success && phone.length > 0) {
            setErr(parsed.error.issues[0].message);
        } else {
            setErr("");
        };
    }, [phone]);

    const handleSend = async () => {
        if (!isValid) return;
        setErr("");
        try {
            const verifier = await buildRecaptcha(auth, "recaptcha-container-setup");
            const provider = new PhoneAuthProvider(auth);
            const verificationId = await provider.verifyPhoneNumber(
                toE164Japan(phone),
                verifier
            );
            router.push(
                `/mypage/twoFactorSetting/verify?vid=${verificationId}&phone=${encodeURIComponent(
                    phone
                )}`
            );
        } catch (e: any) {
            setErr(e.message);
        };
    };

    return (
        <div className="max-w-sm mx-auto py-10">
            <h1 className="text-lg font-semibold mb-4">電話番号の登録</h1>
            <input
                className="border p-2 w-full mb-2"
                placeholder="08012345678"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
            />
            {err && <p className="text-red-500 text-sm mb-2">{err}</p>}
            <Button onClick={handleSend} isDisabled={!isValid}>
                SMS を送信
            </Button>
            {/* Invisible reCAPTCHA */}
            <div id="recaptcha-container-setup" />
        </div>
    );
};
