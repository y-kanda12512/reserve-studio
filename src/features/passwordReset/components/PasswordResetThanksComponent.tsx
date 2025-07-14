"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

export const PasswordResetThanksComponent = () => {
    const router = useRouter();
    const [email, setEmail] = useState<string | null>(null);

    useEffect(() => {
        const storedEmail = window.localStorage.getItem("passwordResetEmail");

        if (!storedEmail) {
            router.push("/passwordReset");
            toast.error("パスワードリセットメールを確認してください。");
        } else {
            setEmail(storedEmail);
        }
    }, [router]);

    if (!email) return null;

    return (
        <>
            <p className="text-center mt-[24px] text-[14px] font-semibold lg:mt-[48px] lg:text-[24px]">メールをご確認ください</p>
            <div className="mt-[14px] lg:mt-[24px]">
                <p className="text-center text-[14px] font-semibold lg:text-[24px]">{email}</p>
                <div className="mt-[24px] flex flex-col items-center text-center text-[14px] gap-y-[24px] lg:mt-[40px] lg:text-[16px] lg:gap-y-[40px]">
                    <p className="font-light">
                        パスワードリセットメールを送信しました。
                        <br />
                        メールをご確認ください。
                    </p>
                    <p className="mt-4 text-center">
                        ※メールが届かない場合は
                        <Link href="/contact" target="_blank" className="text-accent hover:opacity-70">
                            こちら
                        </Link>
                        からお問い合わせください。
                    </p>
                </div>
            </div>
        </>
    );
};
