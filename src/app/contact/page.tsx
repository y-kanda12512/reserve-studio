import { ContactComponent } from "@/features/contact/components/ContactComponent";
import { Meta } from "@/utils/meta";
import { Metadata } from "next";

export const generateMetadata = async (): Promise<Metadata> =>
    Meta({
        title: "お問い合わせ",
        description: "お問い合わせ | 音楽スタジオ専用予約サイト「ReserveStudio」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: "/contact",
    });

export default function ContactPage() {
    return (
        <div className="max-w-tight m-auto px-4 py-6 lg:py-10">
            <div className="text-center font-bold mb-2 lg:mb-4">お問い合わせ</div>
            <div className="text-darkGray1 p-4 text-sm">
                <ContactComponent />
            </div>
        </div>
    );
}
