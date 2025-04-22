import Image from "next/image";
import ReservationLayout from "@/app/reservation/layout";
import Script from "next/script";
import Link from "next/link";

export default function ReservationResultPage() {
    return (
        <>
            <ReservationLayout>
                <Script src="/js/reservationConfirmButton.js" strategy="afterInteractive"></Script>
                <h1 className="font-bold text-center lg:text-[28px]">お支払い</h1>
                <div className="flex justify-between gap-x-[10px] max-w-[777px] mx-auto mt-[16px] lg:gap-x-[14px]">
                    <div className="w-[calc((144/777)*100%)]">
                        <div className="h-2 bg-lightGray2"></div>
                        <p className="mt-2 text-center text-[12px] font-light tracking-[1.6px]">予約内容</p>
                    </div>
                    <div className="w-[calc((144/777)*100%)]">
                        <div className="h-2 bg-lightGray2"></div>
                        <p className="mt-2 text-center text-[12px] font-light tracking-[1.6px]">オプション設定</p>
                    </div>
                    <div className="w-[calc((144/777)*100%)]">
                        <div className="h-2 bg-lightGray2"></div>
                        <p className="mt-2 text-center text-[12px] font-light tracking-[1.6px]">支払情報</p>
                    </div>
                    <div className="w-[calc((144/777)*100%)]">
                        <div className="h-2 bg-accent"></div>
                        <p className="mt-2 text-center text-[12px] font-light tracking-[1.6px]">最終確認</p>
                    </div>
                    <div className="w-[calc((144/777)*100%)]">
                        <div className="h-2 bg-lightGray2"></div>
                        <p className="mt-2 text-center text-[12px] font-light tracking-[1.6px]">予約完了</p>
                    </div>
                </div>

                <div className="flex flex-col justify-between items-start max-w-[800px] mx-auto mt-[24px] gap-y-[24px] lg:mt-[40px]">
                    <div className="w-full">
                        <div>
                            <div className="flex gap-x-3.5 items-center p-[14px] bg-attention lg:pt-6 lg:pr-[18px] lg:pb-6 lg:pl-5">
                                <div className="flex-shrink-0">
                                    <Image src="/reservation/warning.png" alt="危険アイコン" width={52} height={52} className="w-[52px] h-[52px] object-contain" />
                                </div>
                                <div>
                                    <p className="text-textAttention text-[18px] font-semibold lg:text-[24px]">予約はまだ成立していません</p>
                                    <p className="text-[12px] font-light lg:text-[16px]">予約内容をご確認の上、「予約を確定する」ボタンを押してください。</p>
                                </div>
                            </div>
                            <div className="flex flex-col gap-y-6 mt-6">
                                <div>
                                    <h2 className="pb-[14px] text-[18px] font-semibold">予約詳細</h2>
                                    <div className="flex flex-col">
                                        <div className="flex w-full">
                                            <div className="w-[86px] lg:w-[144px] flex-shrink-0 pt-[13px] pr-[14px] pb-[13px] pl-[14px] text-darkGray2 text-xs font-semibold bg-darkGray6 min-h-[46px] border-t border-t-lightGray4 border-b border-b-white">店舗名</div>
                                            <div className="w-full pt-[11.5px] pr-[14px] pb-[11.5px] pl-[14px] text-sm leading-[1.5] border-t border-b border-r border-lightGray4 font-semibold">BASS ON TOP 池袋西口店</div>
                                        </div>
                                        <div className="flex w-full">
                                            <div className="w-[86px] lg:w-[144px] flex-shrink-0 pt-[13px] pr-[14px] pb-[13px] pl-[14px] text-darkGray2 text-xs font-semibold bg-darkGray6 min-h-[46px] border-t border-t-lightGray4 border-b border-b-white">店舗名</div>
                                            <div className="w-full pt-[11.5px] pr-[14px] pb-[11.5px] pl-[14px] text-sm leading-[1.5] border-t border-b border-r border-lightGray4 font-semibold">1 studio</div>
                                        </div>
                                        <div className="flex w-full">
                                            <div className="w-[86px] lg:w-[144px] flex-shrink-0 pt-[13px] pr-[14px] pb-[13px] pl-[14px] text-darkGray2 text-xs font-semibold bg-darkGray6 min-h-[46px] border-t border-t-lightGray4 border-b border-b-white">予約日</div>
                                            <div className="w-full pt-[11.5px] pr-[14px] pb-[11.5px] pl-[14px] text-sm leading-[1.5] border-t border-b border-r border-lightGray4 font-semibold">2024/11/11(月)</div>
                                        </div>
                                        <div className="flex w-full">
                                            <div className="w-[86px] lg:w-[144px] flex-shrink-0 pt-[13px] pr-[14px] pb-[13px] pl-[14px] text-darkGray2 text-xs font-semibold bg-darkGray6 min-h-[46px] border-t border-t-lightGray4 border-b border-b-white">予約時間</div>
                                            <div className="w-full pt-[11.5px] pr-[14px] pb-[11.5px] pl-[14px] text-sm leading-[1.5] border-t border-b border-r border-lightGray4 font-semibold">18:00 〜 22:00</div>
                                        </div>
                                        <div className="flex w-full">
                                            <div className="w-[86px] lg:w-[144px] flex-shrink-0 pt-[13px] pr-[14px] pb-[13px] pl-[14px] text-darkGray2 text-xs font-semibold bg-darkGray6 min-h-[46px] border-t border-t-lightGray4 border-b border-b-white">人数</div>
                                            <div className="w-full pt-[11.5px] pr-[14px] pb-[11.5px] pl-[14px] text-sm leading-[1.5] border-t border-b border-r border-lightGray4">4名</div>
                                        </div>
                                        <div className="flex w-full">
                                            <div className="w-[86px] lg:w-[144px] flex-shrink-0 pt-[13px] pr-[14px] pb-[13px] pl-[14px] text-darkGray2 text-xs font-semibold bg-darkGray6 min-h-[46px] border-t border-t-lightGray4 border-b border-b-white">駐車場</div>
                                            <div className="w-full pt-[11.5px] pr-[14px] pb-[11.5px] pl-[14px] text-sm leading-[1.5] border-t border-b border-r border-lightGray4">なし</div>
                                        </div>
                                        <div className="flex w-full">
                                            <div className="w-[86px] lg:w-[144px] flex-shrink-0 pt-[13px] pr-[14px] pb-[13px] pl-[14px] text-darkGray2 text-xs font-semibold bg-darkGray6 min-h-[46px] border-t border-t-lightGray4 border-b border-b-white">プラン</div>
                                            <div className="w-full pt-[11.5px] pr-[14px] pb-[11.5px] pl-[14px] text-sm leading-[1.5] border-t border-b border-r border-lightGray4">
                                                <div className="flex justify-between gap-[20px]">
                                                    <span>通常料金</span>
                                                    <span className="font-semibold">¥2,910</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex w-full">
                                            <div className="w-[86px] lg:w-[144px] flex-shrink-0 pt-[13px] pr-[14px] pb-[13px] pl-[14px] text-darkGray2 text-xs font-semibold bg-darkGray6 min-h-[46px] border-t border-t-lightGray4 border-b border-b-white">オプション</div>
                                            <div className="w-full pt-[11.5px] pr-[14px] pb-[11.5px] pl-[14px] text-sm leading-[1.5] border-t border-b border-r border-lightGray4">
                                                <div>
                                                    <div className="flex justify-between gap-[20px]">
                                                        <p>SHURE SM58</p>
                                                        <p className="font-semibold">¥0</p>
                                                    </div>
                                                </div>
                                                <div className="mt-[14px]">
                                                    <div className="flex justify-between gap-[20px]">
                                                        <p>audio-technica ワイヤレスマイク　ATW1102</p>
                                                        <p className="font-semibold">¥200</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex w-full">
                                            <div className="w-[86px] lg:w-[144px] flex-shrink-0 pt-[13px] pr-[14px] pb-[13px] pl-[14px] text-darkGray2 text-xs font-semibold bg-darkGray6 min-h-[46px] border-t border-t-lightGray4 border-b border-b-white">消費税</div>
                                            <div className="w-full pt-[11.5px] pr-[14px] pb-[11.5px] pl-[14px] text-sm leading-[1.5] border-t border-b border-r border-lightGray4">
                                                <div className="flex justify-end">
                                                    <div className="font-semibold">¥310</div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex w-full">
                                            <div className="w-[86px] lg:w-[144px] flex-shrink-0 pt-[13px] pr-[14px] pb-[13px] pl-[14px] text-darkGray2 text-xs font-semibold bg-darkGray6 min-h-[46px] border-t border-t-lightGray4 border-b border-b-white">合計</div>
                                            <div className="w-full pt-[11.5px] pr-[14px] pb-[11.5px] pl-[14px] text-sm leading-[1.5] border-t border-b border-r border-lightGray4">
                                                <div className="flex justify-end">
                                                    <div className="font-semibold">¥3,420</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <h2 className="pb-[14px] text-[18px] font-semibold">支払い</h2>
                                    <div className="flex flex-col">
                                        <div className="flex w-full">
                                            <div className="w-[86px] lg:w-[144px] flex-shrink-0 pt-[13px] pr-[14px] pb-[13px] pl-[14px] text-darkGray2 text-xs font-semibold bg-darkGray6 min-h-[46px] border-t border-t-lightGray4 border-b border-b-white">支払い方法</div>
                                            <div className="w-full pt-[11.5px] pr-[14px] pb-[11.5px] pl-[14px] text-sm leading-[1.5] border-t border-b border-r border-lightGray4">クレジットカード</div>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <h2 className="pb-[14px] text-[18px] font-semibold">駐車場</h2>
                                    <div className="flex flex-col">
                                        <div className="flex w-full">
                                            <div className="w-[86px] lg:w-[144px] flex-shrink-0 pt-[13px] pr-[14px] pb-[13px] pl-[14px] text-darkGray2 text-xs font-semibold bg-darkGray6 min-h-[46px] border-t border-t-lightGray4 border-b border-b-white">駐車場</div>
                                            <div className="w-full pt-[11.5px] pr-[14px] pb-[11.5px] pl-[14px] text-sm leading-[1.5] border-t border-b border-r border-lightGray4">
                                                <span>3台駐車可能</span>
                                                <span>※詳しくは店舗へお問合せください。</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <h2 className="pb-[14px] text-[18px] font-semibold">キャンセル規定</h2>
                                    <div>
                                        <div>
                                            【キャンセルについて】
                                            <br />
                                            3日前までは無料でキャンセル可能です。
                                            <br />
                                            予約日当日、前日、前々日はご予約料金の100％がキャンセル料金として発生いたします。
                                            <br />
                                            キャンセル確定後、再度利用する場合は改めてご予約ください。有料期間のキャンセルの場合も同様であり、キャンセル確定後は原則再度利用する場合は予約が必要です。
                                        </div>
                                        <div className="mt-10">
                                            【変更について】
                                            <br />
                                            3日前までは自由に変更可能です。時間短縮も可能です。
                                            <br />
                                            前々日、前日、当日の変更の場合、1度限り変更が可能です。ただし、予約日以降の日程に変更することはできません。また、お時間の短縮はできません。
                                            <br />
                                            変更のご連絡は、ご利用開始時刻までに店舗までお電話にてお願いいたします。
                                            <br />
                                            予約時間の追加、延長はご予約状況により可能です。
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-[24px] lg:mt-[40px]">
                            <label htmlFor="your-privacy" className="cursor-pointer">
                                <input type="checkbox" id="your-privacy" className="reservation-privacy__input" />
                                <span className="reservation-privacy__label-text">
                                    <Link className="text-accent" target="_blank" href="#">
                                        プライバシーポリシー
                                    </Link>
                                    に同意する
                                </span>
                            </label>
                        </div>

                        <div className="res-info-form__submit-area js-show fixed bottom-0 left-0 w-full bg-white transition-all duration-300 ease opacity-0 z-[100] border-t border-lightGray4">
                            <div className="res-info-form__submit-area-wrap flex flex-col items-start justify-between gap-y-5 p-5 max-w-[800px] mx-auto lg:flex-row lg:items-center lg:gap-x-5 lg:px-5 lg:py-10">
                                <div className="res-info-form__submit-area-prev text-accent text-sm font-light">
                                    <button className="relative pl-4 transition-opacity duration-300 ease hover:opacity-70 before:content-[''] before:absolute before:top-1/2 before:left-0 before:-translate-y-1/2 before:w-2 before:h-[13px] before:bg-[url('/common/prevArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain">お支払い選択に戻る</button>
                                </div>
                                <div className="res-info-form__submit-wrap w-full lg:max-w-[300px]">
                                    <button className="submit-btn res-info-form__submit p-4 bg-confirmButton w-full h-full text-white text-[18px] font-semibold tracking-[1.2px] rounded transition-all duration-300 ease border border-confirmButton hover:bg-white hover:text-confirmButton inactive">予約を確定する</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </ReservationLayout>
        </>
    );
}
