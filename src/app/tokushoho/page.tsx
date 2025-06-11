import { TokushohoComponent } from "@/features/tokushoho/components/TokushohoComponent";

export default function TokushohoPage() {
    return (
        <div className="max-w-tight m-auto px-4 py-6 lg:py-10">
            <div className="text-center font-bold mb-2 lg:mb-4">特定商取引</div>
            <div className="text-darkGray1 p-4 text-sm">
                <TokushohoComponent />
            </div>
        </div>
    );
};
