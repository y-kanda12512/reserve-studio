import { AuthLayout } from "@/components/layouts";
import { SignupThanksComponent } from "@/features/signup/components/SignupThanksComponent";
import { Meta } from "@/utils/meta";
import { Metadata } from "next";

export const generateMetadata = async (): Promise<Metadata> =>
    Meta({
        title: "会員登録 メール送信",
        description: "会員登録 メール送信 | 音楽スタジオ専用予約サイト「ReserveStudio」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: "/signup/thanks",
    });

export default function SignupThanksPage() {
    return (
        <AuthLayout>
            <SignupThanksComponent />
        </AuthLayout>
    );
}
