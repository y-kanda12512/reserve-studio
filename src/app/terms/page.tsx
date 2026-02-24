import { TermsComponent } from "@/features/terms/components/TermsComponent";
import { Meta } from "@/utils/meta";
import { Metadata } from "next";

export const generateMetadata = async (): Promise<Metadata> => {
    return Meta({
        title: "利用規約",
        description: "利用規約 | 音楽スタジオ専用予約サイト「ReserveStudio」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: `/terms`,
    });
};

export default function TermsPage() {
    return (
        <div className="max-w-tight m-auto px-4 py-6 lg:py-10">
            <div className="text-center font-bold mb-2 lg:mb-4">利用規約</div>
            <div className="text-darkGray1 p-4 text-sm">
                <TermsComponent />
            </div>
        </div>
    );
}
