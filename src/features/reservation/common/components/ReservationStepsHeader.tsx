import { usePathname } from "next/navigation";

const steps = [
    { key: "availability", label: "予約内容" },
    { key: "options", label: "オプション設定" },
    { key: "payment", label: "支払情報" },
    { key: "result", label: "最終確認" },
    { key: "thanks", label: "予約完了" },
];

const pageTitleMap: Record<string, string> = {
    availability: "スタジオ空き状況",
    options: "オプション選択",
    payment: "お支払い選択",
    result: "最終確認",
    thanks: "予約完了",
};

export const ReservationStepsHeader = () => {
    const pathname = usePathname();
    const currentStep = steps.find((step) => pathname.includes(step.key));
    const pageTitle = currentStep ? pageTitleMap[currentStep.key] : "";

    return (
        <>
            <h1 className="font-bold text-center lg:text-[28px]">{pageTitle}</h1>
            <div className="flex justify-between gap-x-[10px] max-w-[777px] mx-auto mt-[16px] mb-[32px] lg:gap-x-[14px] lg:mb-[50px]">
                {steps.map((step) => (
                    <div key={step.key} className="w-[calc((144/777)*100%)]">
                        <div className={`h-2 ${pathname.includes(step.key) ? "bg-accent" : "bg-lightGray2"}`}></div>
                        <p className="mt-2 text-center text-[12px] font-light tracking-[1.6px]">{step.label}</p>
                    </div>
                ))}
            </div>
        </>
    );
};
