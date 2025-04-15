import Image from "next/image";
import ReservationLayout from "../../studioSelection/layout";

export default function ReservationPaymentPage() {
    return (
        <ReservationLayout>
            <h1 className="font-bold text-center lg:text-[28px]">お支払い選択</h1>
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
                    <div className="h-2 bg-accent"></div>
                    <p className="mt-2 text-center text-[12px] font-light tracking-[1.6px]">支払情報</p>
                </div>
                <div className="w-[calc((144/777)*100%)]">
                    <div className="h-2 bg-lightGray2"></div>
                    <p className="mt-2 text-center text-[12px] font-light tracking-[1.6px]">最終確認</p>
                </div>
                <div className="w-[calc((144/777)*100%)]">
                    <div className="h-2 bg-lightGray2"></div>
                    <p className="mt-2 text-center text-[12px] font-light tracking-[1.6px]">予約完了</p>
                </div>
            </div>

            <div className="flex flex-col justify-between items-start max-w-[800px] mx-auto mt-[24px] gap-y-[24px] lg:mt-[40px]">
                <div className="w-full">
                    <div className="py-6 border-b border-lightGray4">
                        <h2 className="text-[18px] font-semibold">お支払い方法の選択</h2>
                        <div className="mt-6">
                            <div className="flex flex-col gap-y-6">
                                <label className="flex items-center gap-x-3">
                                    <input className="w-[20px] h-[20px] m-0" type="radio" name="your-settlement" defaultChecked />
                                    <span>登録済みのクレジットカード / デビットカード</span>
                                </label>
                                <label className="flex items-center gap-x-3">
                                    <input className="w-[20px] h-[20px] m-0" type="radio" name="your-settlement" />
                                    <span>新しいクレジットカード</span>
                                </label>
                                <div className="flex flex-col gap-y-[14px] lg:gap-y-0">
                                    <div className="flex flex-col lg:flex-row">
                                        <div className="text-[12px] font-semibold text-darkGray2 lg:grid lg:items-center lg:justify-items-start lg:w-[180px] lg:flex-shrink-0 lg:py-[24px] lg:px-[12px] lg:bg-darkGray6 lg:min-h-[84px] lg:border-t lg:border-t-lightGray4 lg:border-b lg:border-b-white">カード番号</div>
                                        <div className="w-full text-[14px] leading-[1.5] mt-2 lg:mt-0 lg:px-3 lg:py-3 lg:border-t lg:border-b lg:border-lightGray4 lg:border-r lg:font-semibold">
                                            <div className="credit-register-body">
                                                <input type="text" className="account-info__text-input w-full border border-gray-300 p-2 rounded" placeholder="例） 1234567890123456" />
                                                <p className="credit-register-body__text mt-2 text-[13px] text-darkGray7">クレジットカードに記載されているカード番号を入力してください（ハイフン等は省く）</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex flex-col lg:flex-row">
                                        <div className="text-[12px] font-semibold text-darkGray2 lg:grid lg:items-center lg:justify-items-start lg:w-[180px] lg:flex-shrink-0 lg:py-[24px] lg:px-[12px] lg:bg-darkGray6 lg:min-h-[84px] lg:border-t lg:border-t-lightGray4 lg:border-b lg:border-b-white">カード有効期限</div>
                                        <div className="w-full mt-2 grid items-center justify-items-start lg:mt-0 lg:px-3 lg:py-3 lg:border-t lg:border-b lg:border-lightGray4 lg:border-r">
                                            <div className="credit-register-body">
                                                <div className="flex gap-x-6">
                                                    <div className="flex items-center gap-x-2">
                                                        <div className="relative before:content-[''] before:absolute before:w-[11px] before:h-[16px] before:top-1/2 before:right-[10px] before:-translate-y-1/2 before:bg-[url('/common/selectArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain">
                                                            <select title="有効年" name="year" id="year" className="pt-[7px] pr-[34px] pb-[7px] pl-[14px] rounded border border-gray-300 bg-white appearance-none">
                                                                <option value="05">05</option>
                                                            </select>
                                                        </div>
                                                        <span>年</span>
                                                    </div>
                                                    <div className="flex items-center gap-x-2">
                                                        <div className="relative before:content-[''] before:absolute before:w-[11px] before:h-[16px] before:top-1/2 before:right-[10px] before:-translate-y-1/2 before:bg-[url('/common/selectArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain">
                                                            <select title="有効月" name="month" id="month" className="pt-[7px] pr-[34px] pb-[7px] pl-[14px] rounded border border-gray-300 bg-white appearance-none">
                                                                <option value="">--</option>
                                                                <option value="04">04</option>
                                                            </select>
                                                        </div>
                                                        <span>月</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex flex-col lg:flex-row">
                                        <div className="text-[12px] font-semibold text-darkGray2 lg:grid lg:items-center lg:justify-items-start lg:w-[180px] lg:flex-shrink-0 lg:py-[24px] lg:px-[12px] lg:bg-darkGray6 lg:min-h-[84px] lg:border-t lg:border-t-lightGray4 lg:border-b lg:border-b-white">カード名義人</div>
                                        <div className="w-full text-[14px] grid items-center justify-items-start leading-[1.5] mt-2 lg:mt-0 lg:px-3 lg:py-3 lg:border-t lg:border-b lg:border-lightGray4 lg:border-r lg:font-semibold">
                                            <div className="w-full">
                                                <input type="text" className="account-info__text-input w-full border border-gray-300 p-2 rounded" placeholder="例）TRY OUT" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <label className="flex items-center gap-x-3">
                                    <input className="w-[20px] h-[20px] m-0" type="radio" name="your-settlement" defaultChecked />
                                    <span>現地決済</span>
                                </label>
                            </div>
                        </div>
                    </div>

                    <ul className="list-disc mt-6 pl-5">
                        <li className="text-[14px] font-light leading-[1.5]">※オンラインカード決済は、予約成立と同時に決済処理が行われます。予約成立日がカード利用日となります。</li>
                        <li className="text-[14px] font-light leading-[1.5]">※オンラインカード決済で「領収書」が必要な場合は、予約完了後にマイページの「領収書データ表示」サービスのご利用が可能です。ご利用に際しては、必ず事前にこちらをご確認ください。 また、領収書データは人数・部屋数・泊数ごとに分割して表示できます。</li>
                        <li className="text-[14px] font-light leading-[1.5]">※「クーポン利用後のお支払金額が0円」の場合は、自動的にクーポン利用額が100円分減算され、100円の決済が発生いたします。この場合、減算されたクーポン利用額の100円分は返却されません。</li>
                        <li className="text-[14px] font-light leading-[1.5]">※オンラインカード決済をご利用いただく場合、安心してご利用いただくため、提携事業者が提供する不正注文検知サービスを利用します。ご利用者の個人情報、注文情報およびご利用の端末情報を提携事業者に必要な範囲内で提供いたします。</li>
                        <li className="text-[14px] font-light leading-[1.5]">※クレジットカードでのお支払いは、株式会社リクルートのAirペイ オンラインを利用いたします。</li>
                    </ul>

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
                                <button className="relative pl-4 transition-opacity duration-300 ease hover:opacity-70 before:content-[''] before:absolute before:top-1/2 before:left-0 before:-translate-y-1/2 before:w-2 before:h-[13px] before:bg-[url('/common/prevArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain">内容確認に戻る</button>
                            </div>
                            <div className="w-full lg:max-w-[300px]">
                                <button className="p-4 bg-accent w-full h-full text-white text-[18px] font-semibold tracking-[1.2px] rounded transition-all duration-300 ease border border-accent hover:bg-white hover:text-accent">最終確認画面へ</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </ReservationLayout>
    );
}
