import { PrivacyComponent } from "@/features/privacy/components/PrivacyComponent";

export default function PrivacyPage() {
    return (
        <div className="max-w-tight m-auto px-4 py-6 lg:py-10">
            <div className="text-center font-bold mb-2 lg:mb-4">プライバシーポリシー</div>
            <div className="text-darkGray1 p-4 text-sm">
                <PrivacyComponent />
            </div>
        </div>
    );
};
