"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getAuth, PhoneAuthProvider, linkWithCredential } from "firebase/auth";
import { app } from "@/libs/firebaseConfig";
import { Button } from "@/components/elements/button/Button";
import { z } from "zod";
import { patchUser } from "@/features/entries/user/api";
import { getIdTokenByClient } from "@/utils/getIdTokenByClient";
import { UserBasicInfo } from "@/features/entries/user/types";

type TwoFactorVerifyProps = {
    userInfo: UserBasicInfo;
    vid: string;
    phoneRaw: string;
};

export const TwoFactorPhoneNumberVerifyForm = ({ userInfo, vid, phoneRaw }: TwoFactorVerifyProps) => {
    const router = useRouter();
    const auth = getAuth(app);
    const [code, setCode] = useState("");
    const [err, setErr] = useState("");
    const [isValid, setIsValid] = useState(false);
    const codeSchema = z.string().regex(/^\d{6}$/, "6桁の数字を入力してください。");

    useEffect(() => {
        const parsed = codeSchema.safeParse(code);
        setIsValid(parsed.success);
        if (!parsed.success && code.length > 0) {
            setErr(parsed.error.issues[0].message);
        } else {
            setErr("");
        };
    }, [code]);

    const handleVerify = async () => {
        if (!vid) return;
        const idToken = await getIdTokenByClient();
        if (!idToken) return;
        setErr("");

        try {
            console.log(code);
            const cred = PhoneAuthProvider.credential(vid, code);

            // 既存ユーザーへ phone provider をリンク
            await linkWithCredential(auth.currentUser!, cred);
            await patchUser(userInfo.id, { phoneNumber: phoneRaw, isTwoFactorEnabled: true}, idToken);

            alert("電話番号を登録しました！");
            router.replace("/mypage/profile");
        } catch (e: any) {
            console.log("エラー内容：", e);

            setErr("コードが間違っています。");
        };
    };

    return (
        <div className="max-w-sm mx-auto py-10">
            <h1 className="text-lg font-semibold mb-4">確認コード入力</h1>
            <p className="mb-2 text-sm text-gray-600">
                {phoneRaw?.replace(/(\d{3})(\d{3,4})(\d{4})/, "$1-$2-$3")}
                宛に送信された 6 桁コードを入力してください。
            </p>
            <input className="border p-2 w-full mb-4" placeholder="123456" value={code} onChange={(e) => setCode(e.target.value)} />
            {err && <p className="text-red-500 text-sm mb-2">{err}</p>}
            <Button onClick={handleVerify} isDisabled={!isValid}>確認して登録</Button>
        </div>
    );
};
