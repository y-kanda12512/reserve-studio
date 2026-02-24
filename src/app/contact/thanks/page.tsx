import { Meta } from "@/utils/meta";
import { Metadata } from "next";

export const generateMetadata = async (): Promise<Metadata> => {
    return Meta({
        title: "お問い合わせ完了",
        description: "お問い合わせ完了 | 音楽スタジオ専用予約サイト「ReserveStudio」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: `/contact/thanks`,
    });
};

export default function ContactThanksPage() {
    return (
        <main className="min-h-screen">
            <div className="max-w-[656px] py-60 mx-auto px-4">
                <div className="flex flex-col items-center space-y-4 mb-10">
                    <p className="font-bold text-lg">お問い合わせが完了しました。</p>
                    <p className="text-sm text-center">
                        担当者が返信いたします。
                        <br />
                        今しばらくお待ちください。
                    </p>
                </div>
            </div>
        </main>
    );
}
