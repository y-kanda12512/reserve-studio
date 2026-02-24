import { AuthLayout } from "@/components/layouts";
import { SignupForm } from "@/features/signup/components/SignupForm";
import { Meta } from "@/utils/meta";
import { redirectIfLogin } from "@/utils/redirectIfLogin";
import { Metadata } from "next";

export const generateMetadata = async (): Promise<Metadata> =>
    Meta({
        title: "会員登録",
        description: "会員登録 | 音楽スタジオ専用予約サイト「ReserveStudio」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: "/signup",
    });

export default async function SignupPage() {
    await redirectIfLogin("/mypage/profile");

    return (
        <AuthLayout>
            <div className="mx-auto max-w-[calc(354px+40px)] lg:max-w-[calc(426px+40px)]">
                <SignupForm />
            </div>
        </AuthLayout>
    );
}
