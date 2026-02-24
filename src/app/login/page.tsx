import { AuthLayout } from "@/components/layouts";
import { LoginForm } from "@/features/login/components/LoginForm";
import { Meta } from "@/utils/meta";
import { redirectIfLogin } from "@/utils/redirectIfLogin";
import { Metadata } from "next";

export const generateMetadata = async (): Promise<Metadata> =>
    Meta({
        title: "ログイン",
        description: "ログイン | 音楽スタジオ専用予約サイト「ReserveStudio」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: "/login",
    });

export default async function LoginPage() {
    await redirectIfLogin("/mypage/profile");

    return (
        <AuthLayout>
            <div className="mx-auto max-w-[calc(354px+40px)] lg:max-w-[calc(426px+40px)]">
                <LoginForm />
            </div>
        </AuthLayout>
    );
}
