"use client";

import { AuthLayout } from "@/components/layouts/AuthLayout";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function SignupThanksPage() {
    const router = useRouter();
    const [email, setEmail] = useState<string | null>(null);

    useEffect(() => {
        const storedEmail = window.localStorage.getItem("emailForSignIn");

        if (!storedEmail) {
            router.push("/signup");
            alert("メールアドレス、パスワードを入力してください。");
        } else {
            setEmail(storedEmail);
        }
    }, [router]);

    if (!email) return null;

    return (
        <AuthLayout>
            <p className="text-center mt-[24px] text-[14px] font-semibold lg:mt-[48px] lg:text-[24px]">メールをご確認ください</p>
            <div className="mt-[14px] lg:mt-[24px]">
                <p className="text-center text-[14px] font-semibold lg:text-[24px]">{email}</p>
                <div className="mt-[24px] flex flex-col items-center text-center text-[14px] gap-y-[24px] lg:mt-[40px] lg:text-[16px] lg:gap-y-[40px]">
                    <p className="font-light">
                        本人確認のため、メール認証が必要です。
                        <br />
                        送信されたメール内の「アカウント登録ボタン」から次のステップへお進みください。
                    </p>
                    <p className="font-light">
                        ※メールが届かない場合は
                        <Link className="inline-block text-accent" href="">
                            サポートページ
                        </Link>
                        をご確認ください。
                    </p>
                </div>
            </div>
        </AuthLayout>
    );
}
