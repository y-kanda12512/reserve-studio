import { TokushohoComponent } from "@/features/tokushoho/components/TokushohoComponent";
import { Meta } from "@/utils/meta";
import { Metadata } from "next";

export const generateMetadata = async (): Promise<Metadata> => {
    return Meta({
        title: "特定商取引法に基づく表記",
        description: "特定商取引法に基づく表記 | 音楽スタジオ専用予約サイト「ReserveStudio」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: `/tokushoho`,
    });
};

export default function TokushohoPage() {
    return (
        <div className="max-w-tight m-auto px-4 py-6 lg:py-10">
            <div className="text-center font-bold mb-2 lg:mb-4">特定商取引法に基づく表記</div>
            <div className="text-darkGray1 p-4 text-sm">
                <TokushohoComponent />
            </div>
        </div>
    );
}
