import { useReservation } from "@/features/reservation/contexts/ReservationContext";
import { deleteSessionInfo, getSessionInfo, setSessionInfo } from "@/utils/cookieUtils";
import { useParams, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ReservationOptionPage() {
    const params = useParams();
    const { studioId } = params;
    const router = useRouter();
    const { reservationData } = useReservation();

    console.log("reservationData:options時点", reservationData);

    useEffect(() => {
        // 1. reservationData の必須フィールドのチェック
        if (!reservationData.selectedDate || !reservationData.reservationStartTime || !reservationData.reservationEndTime) {
            deleteSessionInfo();
            alert("日付と時間は必ず設定してください");
            router.push(`/reservation/${studioId}/availability`);
            localStorage.removeItem("reservationData");
            return;
        }

        // 2. セッション情報のチェック
        const sessionData = getSessionInfo();
        console.log("sessionDataの中身Options時点", sessionData);

        if (!sessionData) {
            router.push(`/reservation/${studioId}/sessionExpired`);
            localStorage.removeItem("reservationData");
            return;
        }

        const currentTime = Date.now();
        const allowedDuration = 30 * 60 * 1000;
        if (currentTime - sessionData.timestamp > allowedDuration) {
            router.push(`/reservation/${studioId}/sessionError`);
            localStorage.removeItem("reservationData");
            return;
        }

        if (sessionData.orderIndex === 3) {
            const answer = confirm("入力データが失われますがよろしいですか？");
            if (answer) {
                sessionData.orderIndex = 1;
            } else {
                router.push(`/reservation/${studioId}/payment`);
                return;
            }
        }

        // 4. 順番（orderIndex）のチェック
        if (sessionData.orderIndex !== 1 && sessionData.orderIndex !== 2) {
            router.push(`/reservation/${studioId}/reservationOrderError`);
            localStorage.removeItem("reservationData");
            return;
        }

        // 5. 正常な場合、セッション情報を更新
        sessionData.lastVisitedPage = "options";
        sessionData.timestamp = currentTime;
        sessionData.orderIndex = 2;
        setSessionInfo(sessionData, 60 * 30);
    }, [router]);

    return (
        <>
            <div className="flex flex-col justify-between items-start max-w-[800px] mx-auto mt-6 gap-y-6 lg:mt-10">
                <div className="w-full">
                    <h2 className="text-base font-bold mb-3 lg:text-lg">オプション機材</h2>
                    <details className="js-details">
                        <summary className="js-summary res-info-form__option-title text-sm pt-[10px] pr-[12px] pb-[9px] pl-[12px] font-semibold border border-darkGray9 bg-lightGray4 relative before:content-[''] before:absolute before:origin-center before:right-[14px] before:top-1/2 before:-translate-y-1/2 before:w-[12px] before:h-[16px] before:rotate-[90deg] before:bg-[url('/common/selectArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain before:transition-transform before:duration-300">マイク</summary>
                        <div className="flex justify-between items-center gap-x-2 p-2 border border-lightGray4 min-h-[47px]">
                            <div className="flex flex-col gap-y-2">
                                <div className="res-info-form__option-checkbox-label flex items-center gap-2 cursor-pointer">
                                    <input type="checkbox" className="res-info-form__option-checkbox-input" />
                                    <div className="res-info-form__option-checkbox-text md:max-w-[400px] lg:max-w-[550px]">
                                        <span className="text-sm">テキスト</span>
                                        <div className="flex items-center gap-1 md:hidden">
                                            <span className="text-sm">¥0</span>
                                            <span className="text-xs font-semibold">/1時間</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-5">
                                <div className="flex items-center gap-2 cursor-pointer">
                                    <button type="button" className="w-6 h-6 flex items-center justify-center bg-darkGray5 text-white rounded hover:opacity-[0.7] relative before:content-[''] before:absolute before:w-[10px] before:h-[2px] before:bg-white before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 md:before:w-[16px] md:before:h-[2px] lg:w-8 lg:h-8 lg:before:w-[20px] lg:before:h-[2px]"></button>
                                    <input className="text-center w-10" value="1" />
                                    <button type="button" className="w-6 h-6 flex items-center justify-center bg-white text-accent border border-accent rounded hover:opacity-[0.7] relative before:content-[''] before:absolute before:w-[10px] before:h-[1px] before:bg-accent before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:rotate-[90deg] after:content-[''] after:absolute after:w-[10px] after:h-[1px] after:bg-accent after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 lg:w-8 lg:h-8"></button>
                                </div>
                                <div className="hidden items-center gap-1 flex-shrink-0 md:flex">
                                    <span className="text-sm">¥0</span>
                                    <span className="text-xs font-semibold">/1時間</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-between items-center gap-x-2 p-2 border border-lightGray4 min-h-[47px]">
                            <div className="flex flex-col gap-y-2">
                                <div className="res-info-form__option-checkbox-label flex items-center gap-2 cursor-pointer">
                                    <input type="checkbox" className="res-info-form__option-checkbox-input" />
                                    <div className="res-info-form__option-checkbox-text md:max-w-[400px] lg:max-w-[550px]">
                                        <span className="text-sm">テキスト</span>
                                        <div className="flex items-center gap-1 md:hidden">
                                            <span className="text-sm">¥0</span>
                                            <span className="text-xs font-semibold">/1時間</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-5">
                                <div className="flex items-center gap-2 cursor-pointer">
                                    <button type="button" className="w-6 h-6 flex items-center justify-center bg-darkGray5 text-white rounded hover:opacity-[0.7] relative before:content-[''] before:absolute before:w-[10px] before:h-[2px] before:bg-white before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 md:before:w-[16px] md:before:h-[2px] lg:w-8 lg:h-8 lg:before:w-[20px] lg:before:h-[2px]"></button>
                                    <input className="text-center w-10" value="1" />
                                    <button type="button" className="w-6 h-6 flex items-center justify-center bg-white text-accent border border-accent rounded hover:opacity-[0.7] relative before:content-[''] before:absolute before:w-[10px] before:h-[1px] before:bg-accent before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:rotate-[90deg] after:content-[''] after:absolute after:w-[10px] after:h-[1px] after:bg-accent after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 lg:w-8 lg:h-8"></button>
                                </div>
                                <div className="hidden items-center gap-1 flex-shrink-0 md:flex">
                                    <span className="text-sm">¥0</span>
                                    <span className="text-xs font-semibold">/1時間</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-between items-center gap-x-2 p-2 border border-lightGray4 min-h-[47px]">
                            <div className="flex flex-col gap-y-2">
                                <div className="res-info-form__option-checkbox-label flex items-center gap-2 cursor-pointer">
                                    <input type="checkbox" className="res-info-form__option-checkbox-input" />
                                    <div className="res-info-form__option-checkbox-text md:max-w-[400px] lg:max-w-[550px]">
                                        <span className="text-sm">テキスト</span>
                                        <div className="flex items-center gap-1 md:hidden">
                                            <span className="text-sm">¥0</span>
                                            <span className="text-xs font-semibold">/1時間</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-5">
                                <div className="flex items-center gap-2 cursor-pointer">
                                    <button type="button" className="w-6 h-6 flex items-center justify-center bg-darkGray5 text-white rounded hover:opacity-[0.7] relative before:content-[''] before:absolute before:w-[10px] before:h-[2px] before:bg-white before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 md:before:w-[16px] md:before:h-[2px] lg:w-8 lg:h-8 lg:before:w-[20px] lg:before:h-[2px]"></button>
                                    <input className="text-center w-10" value="1" />
                                    <button type="button" className="w-6 h-6 flex items-center justify-center bg-white text-accent border border-accent rounded hover:opacity-[0.7] relative before:content-[''] before:absolute before:w-[10px] before:h-[1px] before:bg-accent before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:rotate-[90deg] after:content-[''] after:absolute after:w-[10px] after:h-[1px] after:bg-accent after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 lg:w-8 lg:h-8"></button>
                                </div>
                                <div className="hidden items-center gap-1 flex-shrink-0 md:flex">
                                    <span className="text-sm">¥0</span>
                                    <span className="text-xs font-semibold">/1時間</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-between items-center gap-x-2 p-2 border border-lightGray4 min-h-[47px]">
                            <div className="flex flex-col gap-y-2">
                                <div className="res-info-form__option-checkbox-label flex items-center gap-2 cursor-pointer">
                                    <input type="checkbox" className="res-info-form__option-checkbox-input" />
                                    <div className="res-info-form__option-checkbox-text md:max-w-[400px] lg:max-w-[550px]">
                                        <span className="text-sm">テキスト</span>
                                        <div className="flex items-center gap-1 md:hidden">
                                            <span className="text-sm">¥0</span>
                                            <span className="text-xs font-semibold">/1時間</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-5">
                                <div className="flex items-center gap-2 cursor-pointer">
                                    <button type="button" className="w-6 h-6 flex items-center justify-center bg-darkGray5 text-white rounded hover:opacity-[0.7] relative before:content-[''] before:absolute before:w-[10px] before:h-[2px] before:bg-white before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 md:before:w-[16px] md:before:h-[2px] lg:w-8 lg:h-8 lg:before:w-[20px] lg:before:h-[2px]"></button>
                                    <input className="text-center w-10" value="1" />
                                    <button type="button" className="w-6 h-6 flex items-center justify-center bg-white text-accent border border-accent rounded hover:opacity-[0.7] relative before:content-[''] before:absolute before:w-[10px] before:h-[1px] before:bg-accent before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:rotate-[90deg] after:content-[''] after:absolute after:w-[10px] after:h-[1px] after:bg-accent after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 lg:w-8 lg:h-8"></button>
                                </div>
                                <div className="hidden items-center gap-1 flex-shrink-0 md:flex">
                                    <span className="text-sm">¥0</span>
                                    <span className="text-xs font-semibold">/1時間</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-between items-center gap-x-2 p-2 border border-lightGray4 min-h-[47px]">
                            <div className="flex flex-col gap-y-2">
                                <div className="res-info-form__option-checkbox-label flex items-center gap-2 cursor-pointer">
                                    <input type="checkbox" className="res-info-form__option-checkbox-input" />
                                    <div className="res-info-form__option-checkbox-text md:max-w-[400px] lg:max-w-[550px]">
                                        <span className="text-sm">テキスト</span>
                                        <div className="flex items-center gap-1 md:hidden">
                                            <span className="text-sm">¥0</span>
                                            <span className="text-xs font-semibold">/1時間</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-5">
                                <div className="flex items-center gap-2 cursor-pointer">
                                    <button type="button" className="w-6 h-6 flex items-center justify-center bg-darkGray5 text-white rounded hover:opacity-[0.7] relative before:content-[''] before:absolute before:w-[10px] before:h-[2px] before:bg-white before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 md:before:w-[16px] md:before:h-[2px] lg:w-8 lg:h-8 lg:before:w-[20px] lg:before:h-[2px]"></button>
                                    <input className="text-center w-10" value="1" />
                                    <button type="button" className="w-6 h-6 flex items-center justify-center bg-white text-accent border border-accent rounded hover:opacity-[0.7] relative before:content-[''] before:absolute before:w-[10px] before:h-[1px] before:bg-accent before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:rotate-[90deg] after:content-[''] after:absolute after:w-[10px] after:h-[1px] after:bg-accent after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 lg:w-8 lg:h-8"></button>
                                </div>
                                <div className="hidden items-center gap-1 flex-shrink-0 md:flex">
                                    <span className="text-sm">¥0</span>
                                    <span className="text-xs font-semibold">/1時間</span>
                                </div>
                            </div>
                        </div>
                    </details>

                    <details className="js-details">
                        <summary className="js-summary res-info-form__option-title text-sm pt-[10px] pr-[12px] pb-[9px] pl-[12px] font-semibold border border-darkGray9 bg-lightGray4 relative before:content-[''] before:absolute before:origin-center before:right-[14px] before:top-1/2 before:-translate-y-1/2 before:w-[12px] before:h-[16px] before:rotate-[90deg] before:bg-[url('/common/selectArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain before:transition-transform before:duration-300">ギター</summary>
                        <div className="flex justify-between items-center gap-x-2 p-2 border border-lightGray4 min-h-[47px]">
                            <div className="flex flex-col gap-y-2">
                                <div className="res-info-form__option-checkbox-label flex items-center gap-2 cursor-pointer">
                                    <input type="checkbox" className="res-info-form__option-checkbox-input" />
                                    <div className="res-info-form__option-checkbox-text md:max-w-[400px] lg:max-w-[550px]">
                                        <span className="text-sm">テキスト</span>
                                        <div className="flex items-center gap-1 md:hidden">
                                            <span className="text-sm">¥0</span>
                                            <span className="text-xs font-semibold">/1時間</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-5">
                                <div className="flex items-center gap-2 cursor-pointer">
                                    <button type="button" className="w-6 h-6 flex items-center justify-center bg-darkGray5 text-white rounded hover:opacity-[0.7] relative before:content-[''] before:absolute before:w-[10px] before:h-[2px] before:bg-white before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 md:before:w-[16px] md:before:h-[2px] lg:w-8 lg:h-8 lg:before:w-[20px] lg:before:h-[2px]"></button>
                                    <input className="text-center w-10" value="1" />
                                    <button type="button" className="w-6 h-6 flex items-center justify-center bg-white text-accent border border-accent rounded hover:opacity-[0.7] relative before:content-[''] before:absolute before:w-[10px] before:h-[1px] before:bg-accent before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:rotate-[90deg] after:content-[''] after:absolute after:w-[10px] after:h-[1px] after:bg-accent after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 lg:w-8 lg:h-8"></button>
                                </div>
                                <div className="hidden items-center gap-1 flex-shrink-0 md:flex">
                                    <span className="text-sm">¥0</span>
                                    <span className="text-xs font-semibold">/1時間</span>
                                </div>
                            </div>
                        </div>
                    </details>

                    <details className="js-details">
                        <summary className="js-summary res-info-form__option-title text-sm pt-[10px] pr-[12px] pb-[9px] pl-[12px] font-semibold border border-darkGray9 bg-lightGray4 relative before:content-[''] before:absolute before:origin-center before:right-[14px] before:top-1/2 before:-translate-y-1/2 before:w-[12px] before:h-[16px] before:rotate-[90deg] before:bg-[url('/common/selectArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain before:transition-transform before:duration-300">ベース</summary>
                        <div className="flex justify-between items-center gap-x-2 p-2 border border-lightGray4 min-h-[47px]">
                            <div className="flex flex-col gap-y-2">
                                <div className="res-info-form__option-checkbox-label flex items-center gap-2 cursor-pointer">
                                    <input type="checkbox" className="res-info-form__option-checkbox-input" />
                                    <div className="res-info-form__option-checkbox-text md:max-w-[400px] lg:max-w-[550px]">
                                        <span className="text-sm">テキスト</span>
                                        <div className="flex items-center gap-1 md:hidden">
                                            <span className="text-sm">¥0</span>
                                            <span className="text-xs font-semibold">/1時間</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-5">
                                <div className="flex items-center gap-2 cursor-pointer">
                                    <button type="button" className="w-6 h-6 flex items-center justify-center bg-darkGray5 text-white rounded hover:opacity-[0.7] relative before:content-[''] before:absolute before:w-[10px] before:h-[2px] before:bg-white before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 md:before:w-[16px] md:before:h-[2px] lg:w-8 lg:h-8 lg:before:w-[20px] lg:before:h-[2px]"></button>
                                    <input className="text-center w-10" value="1" />
                                    <button type="button" className="w-6 h-6 flex items-center justify-center bg-white text-accent border border-accent rounded hover:opacity-[0.7] relative before:content-[''] before:absolute before:w-[10px] before:h-[1px] before:bg-accent before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:rotate-[90deg] after:content-[''] after:absolute after:w-[10px] after:h-[1px] after:bg-accent after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 lg:w-8 lg:h-8"></button>
                                </div>
                                <div className="hidden items-center gap-1 flex-shrink-0 md:flex">
                                    <span className="text-sm">¥0</span>
                                    <span className="text-xs font-semibold">/1時間</span>
                                </div>
                            </div>
                        </div>
                    </details>

                    <details className="js-details">
                        <summary className="js-summary res-info-form__option-title text-sm pt-[10px] pr-[12px] pb-[9px] pl-[12px] font-semibold border border-darkGray9 bg-lightGray4 relative before:content-[''] before:absolute before:origin-center before:right-[14px] before:top-1/2 before:-translate-y-1/2 before:w-[12px] before:h-[16px] before:rotate-[90deg] before:bg-[url('/common/selectArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain before:transition-transform before:duration-300">ドラム</summary>
                        <div className="flex justify-between items-center gap-x-2 p-2 border border-lightGray4 min-h-[47px]">
                            <div className="flex flex-col gap-y-2">
                                <div className="res-info-form__option-checkbox-label flex items-center gap-2 cursor-pointer">
                                    <input type="checkbox" className="res-info-form__option-checkbox-input" />
                                    <div className="res-info-form__option-checkbox-text md:max-w-[400px] lg:max-w-[550px]">
                                        <span className="text-sm">テキスト</span>
                                        <div className="flex items-center gap-1 md:hidden">
                                            <span className="text-sm">¥0</span>
                                            <span className="text-xs font-semibold">/1時間</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-5">
                                <div className="flex items-center gap-2 cursor-pointer">
                                    <button type="button" className="w-6 h-6 flex items-center justify-center bg-darkGray5 text-white rounded hover:opacity-[0.7] relative before:content-[''] before:absolute before:w-[10px] before:h-[2px] before:bg-white before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 md:before:w-[16px] md:before:h-[2px] lg:w-8 lg:h-8 lg:before:w-[20px] lg:before:h-[2px]"></button>
                                    <input className="text-center w-10" value="1" />
                                    <button type="button" className="w-6 h-6 flex items-center justify-center bg-white text-accent border border-accent rounded hover:opacity-[0.7] relative before:content-[''] before:absolute before:w-[10px] before:h-[1px] before:bg-accent before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:rotate-[90deg] after:content-[''] after:absolute after:w-[10px] after:h-[1px] after:bg-accent after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 lg:w-8 lg:h-8"></button>
                                </div>
                                <div className="hidden items-center gap-1 flex-shrink-0 md:flex">
                                    <span className="text-sm">¥0</span>
                                    <span className="text-xs font-semibold">/1時間</span>
                                </div>
                            </div>
                        </div>
                    </details>

                    <details className="js-details">
                        <summary className="js-summary res-info-form__option-title text-sm pt-[10px] pr-[12px] pb-[9px] pl-[12px] font-semibold border border-darkGray9 bg-lightGray4 relative before:content-[''] before:absolute before:origin-center before:right-[14px] before:top-1/2 before:-translate-y-1/2 before:w-[12px] before:h-[16px] before:rotate-[90deg] before:bg-[url('/common/selectArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain before:transition-transform before:duration-300">エフェクター</summary>
                        <div className="flex justify-between items-center gap-x-2 p-2 border border-lightGray4 min-h-[47px]">
                            <div className="flex flex-col gap-y-2">
                                <div className="res-info-form__option-checkbox-label flex items-center gap-2 cursor-pointer">
                                    <input type="checkbox" className="res-info-form__option-checkbox-input" />
                                    <div className="res-info-form__option-checkbox-text md:max-w-[400px] lg:max-w-[550px]">
                                        <span className="text-sm">テキスト</span>
                                        <div className="flex items-center gap-1 md:hidden">
                                            <span className="text-sm">¥0</span>
                                            <span className="text-xs font-semibold">/1時間</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-5">
                                <div className="flex items-center gap-2">
                                    <button type="button" className="w-6 h-6 flex items-center justify-center bg-darkGray5 text-white rounded hover:opacity-[0.7] relative before:content-[''] before:absolute before:w-[10px] before:h-[2px] before:bg-white before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 md:before:w-[16px] md:before:h-[2px] lg:w-8 lg:h-8 lg:before:w-[20px] lg:before:h-[2px]"></button>
                                    <input className="text-center w-10" value="1" />
                                    <button type="button" className="w-6 h-6 flex items-center justify-center bg-white text-accent border border-accent rounded hover:opacity-[0.7] relative before:content-[''] before:absolute before:w-[10px] before:h-[1px] before:bg-accent before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:rotate-[90deg] after:content-[''] after:absolute after:w-[10px] after:h-[1px] after:bg-accent after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 lg:w-8 lg:h-8"></button>
                                </div>
                                <div className="hidden items-center gap-1 flex-shrink-0 md:flex">
                                    <span className="text-sm">¥0</span>
                                    <span className="text-xs font-semibold">/1時間</span>
                                </div>
                            </div>
                        </div>
                    </details>

                    <details className="js-details">
                        <summary className="js-summary res-info-form__option-title text-sm pt-[10px] pr-[12px] pb-[9px] pl-[12px] font-semibold border border-darkGray9 bg-lightGray4 relative before:content-[''] before:absolute before:origin-center before:right-[14px] before:top-1/2 before:-translate-y-1/2 before:w-[12px] before:h-[16px] before:rotate-[90deg] before:bg-[url('/common/selectArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain before:transition-transform before:duration-300">アンプ</summary>
                        <div className="flex justify-between items-center gap-x-2 p-2 border border-lightGray4 min-h-[47px]">
                            <div className="flex flex-col gap-y-2">
                                <div className="res-info-form__option-checkbox-label flex items-center gap-2">
                                    <input type="checkbox" className="res-info-form__option-checkbox-input" />
                                    <div className="res-info-form__option-checkbox-text md:max-w-[400px] lg:max-w-[550px]">
                                        <span className="text-sm">テキスト</span>
                                        <div className="flex items-center gap-1 md:hidden">
                                            <span className="text-sm">¥0</span>
                                            <span className="text-xs font-semibold">/1時間</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-5">
                                <div className="flex items-center gap-2">
                                    <button type="button" className="w-6 h-6 flex items-center justify-center bg-darkGray5 text-white rounded hover:opacity-[0.7] relative before:content-[''] before:absolute before:w-[10px] before:h-[2px] before:bg-white before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 md:before:w-[16px] md:before:h-[2px] lg:w-8 lg:h-8 lg:before:w-[20px] lg:before:h-[2px]"></button>
                                    <input className="text-center w-10" value="1" />
                                    <button type="button" className="w-6 h-6 flex items-center justify-center bg-white text-accent border border-accent rounded hover:opacity-[0.7] relative before:content-[''] before:absolute before:w-[10px] before:h-[1px] before:bg-accent before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:rotate-[90deg] after:content-[''] after:absolute after:w-[10px] after:h-[1px] after:bg-accent after:top-1/2 after:left-1/2 after:-translate-x-1/2 after:-translate-y-1/2 lg:w-8 lg:h-8"></button>
                                </div>
                                <div className="hidden items-center gap-1 flex-shrink-0 md:flex">
                                    <span className="text-sm">¥0</span>
                                    <span className="text-xs font-semibold">/1時間</span>
                                </div>
                            </div>
                        </div>
                    </details>

                    <div className="p-2 mt-[60px] bg-lightGray4 rounded lg:mt-[80px]">
                        <div className="flex flex-col p-[14px] gap-y-4 bg-white rounded">
                            <div className="flex flex-col gap-y-1 pb-3 border-b border-lightGray4">
                                <p className="text-[11px] font-light text-darkGray2">利用日時</p>
                                <p className="mt-1 text-[16px] font-semibold text-accent">11/11(月) 18:00 〜 22:00</p>
                            </div>
                            <div className="flex flex-col gap-y-1 pb-3 border-b border-lightGray4">
                                <div className="flex justify-between gap-x-5">
                                    <p className="text-[12px] font-semibold text-darkGray2">スタジオ料金 4名</p>
                                    <p className="text-[16px] font-semibold">¥2,910</p>
                                </div>
                            </div>
                            <div className="flex flex-col gap-y-1 pb-3 border-b border-lightGray4">
                                <div className="flex justify-between gap-x-5">
                                    <p className="text-[12px] font-semibold text-darkGray2">オプション料金</p>
                                    <p className="text-[16px] font-semibold">¥2,910</p>
                                </div>
                                <div>
                                    <div className="flex justify-between gap-x-2">
                                        <div className="text-[12px] font-light">SHURE SM58</div>
                                        <div className="flex justify-between gap-x-5 w-[92px] flex-shrink-0">
                                            <div className="whitespace-nowrap text-[12px] font-light">1個</div>
                                            <div className="text-[12px] font-light font-semibold">¥0</div>
                                        </div>
                                    </div>
                                    <div className="flex justify-between gap-x-2">
                                        <div className="text-[12px] font-light">audio-technica ワイヤレスマイク　ATW1102</div>
                                        <div className="flex justify-between gap-x-5 w-[92px] flex-shrink-0">
                                            <div className="whitespace-nowrap text-[12px] font-light">1個</div>
                                            <div className="text-[12px] font-light font-semibold">¥200</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-col gap-y-1 pb-3 border-b border-lightGray4">
                                <div className="flex justify-between gap-x-5">
                                    <p className="text-[12px] font-semibold text-darkGray2">税別</p>
                                    <p className="text-[16px] font-semibold">¥3,110</p>
                                </div>
                            </div>
                            <div className="flex flex-col gap-y-1 pb-3 border-b border-lightGray4">
                                <div className="flex justify-between gap-x-5">
                                    <p className="text-[12px] font-semibold text-darkGray2">消費税</p>
                                    <p className="text-[16px] font-semibold">¥310</p>
                                </div>
                            </div>
                            <div className="flex flex-col gap-y-1">
                                <div className="flex justify-between gap-x-5">
                                    <p className="sum text-[12px] font-semibold text-darkGray2 lg:text-[18px]">合計金額</p>
                                    <p className="sum text-[16px] font-semibold lg:text-[18px]">¥3,420</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="res-info-form__submit-area js-show fixed bottom-0 left-0 w-full bg-white transition-all duration-300 ease opacity-0 z-[100] border-t border-lightGray4">
                        <div className="flex flex-col items-start justify-between gap-y-5 p-5 max-w-[800px] mx-auto border-t border-lightGray4 lg:flex-row lg:items-center lg:gap-x-5 lg:px-5 lg:py-10">
                            <div className="text-accent text-sm font-light">
                                <button className="relative pl-4 transition-opacity duration-300 ease hover:opacity-70 before:content-[''] before:absolute before:top-1/2 before:left-0 before:-translate-y-1/2 before:w-2 before:h-[13px] before:bg-[url('/common/prevArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain">日付選択に戻る</button>
                            </div>
                            <div className="w-full lg:max-w-[300px]">
                                <button className="p-4 bg-accent w-full h-full text-white text-[18px] font-semibold tracking-[1.2px] rounded transition-all duration-300 ease border border-accent hover:bg-white hover:text-accent">支払い情報へ</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
