import { PrivacyComponent } from "@/features/privacy/components/PrivacyComponent";
import { Meta } from "@/utils/meta";
import { Metadata } from "next";

export const generateMetadata = async (): Promise<Metadata> =>
    Meta({
        title: "プライバシーポリシー",
        description: "プライバシーポリシー | 音楽スタジオ専用予約サイト「ReserveStudio」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: "/privacy",
    });

export default function PrivacyPage() {
    return (
        <div className="max-w-tight m-auto px-4 py-6 lg:py-10">
            <div className="text-center font-bold mb-2 lg:mb-4">プライバシーポリシー</div>
            <div className="text-darkGray1 p-4 text-sm">
                <PrivacyComponent />
            </div>
        </div>
    );
}
