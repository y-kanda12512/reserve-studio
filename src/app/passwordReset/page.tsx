import { AuthLayout } from "@/components/layouts";
import { PasswordResetForm } from "@/features/passwordReset/components/PasswordResetForm";
import { Meta } from "@/utils/meta";
import { Metadata } from "next";

export const generateMetadata = async (): Promise<Metadata> =>
    Meta({
        title: "パスワードリセット",
        description: "パスワードリセット | 音楽スタジオ専用予約サイト「ReserveStudio」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: "/passwordReset",
    });

export default function PasswordResetPage() {
    return (
        <AuthLayout>
            <div className="mx-auto max-w-[calc(354px+40px)] lg:max-w-[calc(426px+40px)]">
                <PasswordResetForm />
            </div>
        </AuthLayout>
    );
}
