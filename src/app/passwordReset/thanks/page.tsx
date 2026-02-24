import { AuthLayout } from "@/components/layouts";
import { PasswordResetThanksComponent } from "@/features/passwordReset/components/PasswordResetThanksComponent";
import { Meta } from "@/utils/meta";
import { Metadata } from "next";

export const generateMetadata = async (): Promise<Metadata> =>
    Meta({
        title: "パスワードリセット メール送信",
        description: "パスワードリセット メール送信 | 音楽スタジオ専用予約サイト「ReserveStudio」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: "/passwordReset/thanks",
    });

export default function PasswordResetThanksPage() {
    return (
        <AuthLayout>
            <PasswordResetThanksComponent />
        </AuthLayout>
    );
}
