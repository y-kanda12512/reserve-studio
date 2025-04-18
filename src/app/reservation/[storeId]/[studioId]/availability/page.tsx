import Image from "next/image";
import { ReservationProvider } from "@/features/reservation/contexts/ReservationContext";

export default function ReservationsAvailabilityPage() {
    return (
        <>
            <ReservationProvider>
                <h1 className="font-bold text-center lg:text-[28px]">スタジオ空き状況</h1>
                <div className="flex justify-between gap-x-[10px] max-w-[777px] mx-auto mt-[16px] lg:gap-x-[14px]">
                    <div className="w-[calc((144/777)*100%)]">
                        <div className="h-2 bg-accent"></div>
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
                        <div className="flex w-full pb-[24px] gap-x-[12px] items-center border-b border-lightGray4 md:gap-x-[40px] lg:pb-[40px]">
                            <div className="rounded-[6px] overflow-hidden">
                                <Image src="/common/studio1.png" alt="スタジオ画像" width={200} height={135} className="w-[120px] h-[81px] object-contain lg:w-[200px] lg:h-[135px] mx-auto" />
                            </div>
                            <div className="flex flex-col gap-y-[14px]">
                                <div className="sp-hidden hidden lg:flex lg:flex-row lg:items-center">
                                    <div className="text-[11px] w-[44px]">店名</div>
                                    <div className="text-[12px] font-semibold md:text-[16px]">BASS ON TOP 池袋西口店</div>
                                </div>
                                <div className="sp-hidden hidden lg:flex lg:flex-row lg:items-center">
                                    <div className="text-[11px] w-[44px]">部屋</div>
                                    <div className="text-[12px] font-semibold md:text-[14px]">1 Studio</div>
                                </div>
                                <div className="pc-hidden flex lg:hidden">
                                    <div className="text-[11px] w-[44px]">部屋</div>
                                    <div className="text-[12px] font-semibold">BASS ON TOP 池袋西口店 1 Studio</div>
                                </div>
                                <div className="flex flex-col lg:flex-row lg:items-center">
                                    <div className="text-[11px] w-[44px]">利用日時</div>
                                    <div className="text-[12px] font-semibold text-accent">
                                        <span className="text-[12px] font-semibold">11/11(月)</span>
                                        <span>18:00</span>〜<span>22:00</span>
                                    </div>
                                </div>
                                <div className="flex flex-col lg:flex-row lg:items-center">
                                    <div className="text-[11px] w-[44px]">料金</div>
                                    <div>
                                        <span className="text-[12px] font-semibold md:text-[18px]">¥5,940〜</span>
                                        <span className="text-[12px]">/時間</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="w-full lg:pt-0 lg:border-t-0">
                        <div className="pb-[24px] mt-[24px] pb-[24px] border-b border-lightGray4 first:mt-0 lg:mt-[40px]">
                            <h2 className="text-[14px] font-bold lg:text-[18px]">利用時間</h2>
                            <div className="flex flex-wrap mt-[9px] gap-[13px] gap-x-[calc((6/374)*100%)] lg:mt-[14px] lg:gap-[10px]">
                                <button className="flex flex-col items-center gap-y-[4px] w-[calc((69/374)*100%)] px-[14px] pt-[14px] pb-[11px] text-[12px] font-normal border border-darkGray8 sm:px-[10px] lg:w-[80px] lg:px-[17px] lg:pt-[18px] lg:pb-[19px] lg:text-[14px] lg:gap-y-[6px]">
                                    <span className="text-[12px] lg:text-[14px]">12:00</span>
                                    <Image src={"/reservation/reservationSlotReservationPossible.png"} alt="丸アイコン" className="w-6 h-6 mt-2 mx-auto object-contain" width={14} height={14}></Image>
                                </button>
                                <button className="flex flex-col items-center gap-y-[4px] w-[calc((69/374)*100%)] px-[14px] pt-[14px] pb-[11px] text-[12px] font-normal border border-darkGray8 sm:px-[10px] lg:w-[80px] lg:px-[17px] lg:pt-[18px] lg:pb-[19px] lg:text-[14px] lg:gap-y-[6px]">
                                    <span className="text-[12px] lg:text-[14px]">13:00</span>
                                    <Image src={"/reservation/reservationSlotReservationPossible.png"} alt="丸アイコン" className="w-6 h-6 mt-2 mx-auto object-contain" width={14} height={14}></Image>
                                </button>
                                <button className="flex flex-col items-center gap-y-[4px] w-[calc((69/374)*100%)] px-[14px] pt-[14px] pb-[11px] text-[12px] font-normal border border-darkGray8 sm:px-[10px] lg:w-[80px] lg:px-[17px] lg:pt-[18px] lg:pb-[19px] lg:text-[14px] lg:gap-y-[6px]">
                                    <span className="text-[12px] lg:text-[14px]">14:00</span>
                                    <Image src={"/reservation/reservationSlotReservationPossible.png"} alt="丸アイコン" className="w-6 h-6 mt-2 mx-auto object-contain" width={14} height={14}></Image>
                                </button>
                                <button className="flex flex-col items-center gap-y-[4px] w-[calc((69/374)*100%)] px-[14px] pt-[14px] pb-[11px] text-[12px] font-normal border border-darkGray8 sm:px-[10px] lg:w-[80px] lg:px-[17px] lg:pt-[18px] lg:pb-[19px] lg:text-[14px] lg:gap-y-[6px]">
                                    <span className="text-[12px] lg:text-[14px]">15:00</span>
                                    <Image src={"/reservation/reservationSlotReservationPossible.png"} alt="丸アイコン" className="w-6 h-6 mt-2 mx-auto object-contain" width={14} height={14}></Image>
                                </button>
                                <button className="flex flex-col items-center gap-y-[4px] w-[calc((69/374)*100%)] px-[14px] pt-[14px] pb-[11px] text-[12px] font-normal border border-darkGray8 sm:px-[10px] lg:w-[80px] lg:px-[17px] lg:pt-[18px] lg:pb-[19px] lg:text-[14px] lg:gap-y-[6px]">
                                    <span className="text-[12px] lg:text-[14px]">16:00</span>
                                    <Image src={"/reservation/reservationSlotReservationPossible.png"} alt="丸アイコン" className="w-6 h-6 mt-2 mx-auto object-contain" width={14} height={14}></Image>
                                </button>
                                <button className="flex flex-col items-center gap-y-[4px] w-[calc((69/374)*100%)] px-[14px] pt-[14px] pb-[11px] text-[12px] font-normal border border-darkGray8 sm:px-[10px] lg:w-[80px] lg:px-[17px] lg:pt-[18px] lg:pb-[19px] lg:text-[14px] lg:gap-y-[6px]">
                                    <span className="text-[12px] lg:text-[14px]">17:00</span>
                                    <Image src={"/reservation/reservationSlotReservationPossible.png"} alt="丸アイコン" className="w-6 h-6 mt-2 mx-auto object-contain" width={14} height={14}></Image>
                                </button>
                                <button className="flex flex-col items-center gap-y-[4px] w-[calc((69/374)*100%)] px-[14px] pt-[14px] pb-[11px] text-[12px] font-normal border border-darkGray8 sm:px-[10px] lg:w-[80px] lg:px-[17px] lg:pt-[18px] lg:pb-[19px] lg:text-[14px] lg:gap-y-[6px]">
                                    <span className="text-[12px] lg:text-[14px]">18:00</span>
                                    <Image src={"/reservation/reservationSlotReservationPossible.png"} alt="丸アイコン" className="w-6 h-6 mt-2 mx-auto object-contain" width={14} height={14}></Image>
                                </button>
                                <button className="flex flex-col items-center gap-y-[4px] w-[calc((69/374)*100%)] px-[14px] pt-[14px] pb-[11px] text-[12px] font-normal border border-darkGray8 sm:px-[10px] lg:w-[80px] lg:px-[17px] lg:pt-[18px] lg:pb-[19px] lg:text-[14px] lg:gap-y-[6px]">
                                    <span className="text-[12px] lg:text-[14px]">19:00</span>
                                    <Image src={"/reservation/reservationSlotReservationPossible.png"} alt="丸アイコン" className="w-6 h-6 mt-2 mx-auto object-contain" width={14} height={14}></Image>
                                </button>
                                <button className="flex flex-col items-center gap-y-[4px] w-[calc((69/374)*100%)] px-[14px] pt-[14px] pb-[11px] text-[12px] font-normal border border-darkGray8 sm:px-[10px] lg:w-[80px] lg:px-[17px] lg:pt-[18px] lg:pb-[19px] lg:text-[14px] lg:gap-y-[6px]">
                                    <span className="text-[12px] lg:text-[14px]">20:00</span>
                                    <Image src={"/reservation/reservationSlotReservationPossible.png"} alt="丸アイコン" className="w-6 h-6 mt-2 mx-auto object-contain" width={14} height={14}></Image>
                                </button>
                                <button className="flex flex-col items-center gap-y-[4px] w-[calc((69/374)*100%)] px-[14px] pt-[14px] pb-[11px] text-[12px] font-normal border border-darkGray8 sm:px-[10px] lg:w-[80px] lg:px-[17px] lg:pt-[18px] lg:pb-[19px] lg:text-[14px] lg:gap-y-[6px]">
                                    <span className="text-[12px] lg:text-[14px]">21:00</span>
                                    <Image src={"/reservation/reservationSlotReservationPossible.png"} alt="丸アイコン" className="w-6 h-6 mt-2 mx-auto object-contain" width={14} height={14}></Image>
                                </button>
                                <button className="flex flex-col items-center gap-y-[4px] w-[calc((69/374)*100%)] px-[14px] pt-[14px] pb-[11px] text-[12px] font-normal border border-darkGray8 sm:px-[10px] lg:w-[80px] lg:px-[17px] lg:pt-[18px] lg:pb-[19px] lg:text-[14px] lg:gap-y-[6px]">
                                    <span className="text-[12px] lg:text-[14px]">22:00</span>
                                    <Image src={"/reservation/reservationSlotReservationPossible.png"} alt="丸アイコン" className="w-6 h-6 mt-2 mx-auto object-contain" width={14} height={14}></Image>
                                </button>
                                <button className="flex flex-col items-center gap-y-[4px] w-[calc((69/374)*100%)] px-[14px] pt-[14px] pb-[11px] text-[12px] font-normal border border-darkGray8 sm:px-[10px] lg:w-[80px] lg:px-[17px] lg:pt-[18px] lg:pb-[19px] lg:text-[14px] lg:gap-y-[6px]">
                                    <span className="text-[12px] lg:text-[14px]">23:00</span>
                                    <Image src={"/reservation/reservationSlotReservationPossible.png"} alt="丸アイコン" className="w-6 h-6 mt-2 mx-auto object-contain" width={14} height={14}></Image>
                                </button>
                                <button className="flex flex-col items-center gap-y-[4px] w-[calc((69/374)*100%)] px-[14px] pt-[14px] pb-[11px] text-[12px] font-normal border border-darkGray8 sm:px-[10px] lg:w-[80px] lg:px-[17px] lg:pt-[18px] lg:pb-[19px] lg:text-[14px] lg:gap-y-[6px]">
                                    <span className="text-[12px] lg:text-[14px]">24:00</span>
                                    <Image src={"/reservation/reservationSlotReservationPossible.png"} alt="丸アイコン" className="w-6 h-6 mt-2 mx-auto object-contain" width={14} height={14}></Image>
                                </button>
                            </div>
                        </div>

                        <div className="flex flex-col ">
                            <div className="flex flex-col justify-between py-[24px] border-b border-lightGray4 lg:flex-row lg:items-end lg:gap-x-[78px]">
                                <div className="flex gap-x-[15px] lg:flex-col lg:gap-y-[20px]">
                                    <h2 className="text-[14px] font-bold lg:text-[18px]">予約時間</h2>
                                    <p className="w-[160px] flex-shrink-0">2024年08月31日(土)</p>
                                </div>
                                <div className="flex items-center justify-between mt-[12px] max-w-[400px] lg:mt-0">
                                    <div className="relative before:content-[''] before:absolute before:top-1/2 before:right-[10px] before:-translate-y-1/2 before:w-[11px] before:h-[16px] before:bg-[url('/common/selectArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain mini:before:right-[6px] mini:before:w-[8px] mini:before:h-[12px]">
                                        <select className="w-[72px] h-[40px] p-[8px] rounded border border-darkGray5 bg-white appearance-none text-[14px] mini:w-[50px] mini:p-[8px] mini:text-[12px] lg:w-[70px] lg:text-[16px]">
                                            <option value="">時間</option>
                                            <option value="00">00</option>
                                            <option value="01">01</option>
                                            <option value="02">02</option>
                                            <option value="03">03</option>
                                            <option value="04">04</option>
                                            <option value="05">05</option>
                                            <option value="06">06</option>
                                            <option value="07">07</option>
                                            <option value="08">08</option>
                                            <option value="09">09</option>
                                            <option value="10">10</option>
                                            <option value="11">11</option>
                                            <option value="12">12</option>
                                            <option value="13">13</option>
                                            <option value="14">14</option>
                                            <option value="15">15</option>
                                            <option value="16">16</option>
                                            <option value="17">17</option>
                                            <option value="18">18</option>
                                            <option value="19">19</option>
                                            <option value="20">20</option>
                                            <option value="21">21</option>
                                            <option value="22">22</option>
                                            <option value="23">23</option>
                                        </select>
                                    </div>

                                    <span>：</span>

                                    <div className="relative before:content-[''] before:absolute before:top-1/2 before:right-[10px] before:-translate-y-1/2 before:w-[11px] before:h-[16px] before:bg-[url('/common/selectArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain mini:before:right-[6px] mini:before:w-[8px] mini:before:h-[12px]">
                                        <select className="w-[72px] h-[40px] p-[8px] rounded border border-darkGray5 bg-white appearance-none text-[14px] mini:w-[50px] mini:p-[8px] mini:text-[12px] lg:w-[70px] lg:text-[16px]">
                                            <option value="">分</option>
                                            <option value="00">00</option>
                                            <option value="15">15</option>
                                            <option value="30">30</option>
                                            <option value="45">45</option>
                                        </select>
                                    </div>

                                    <span className="block px-[9px] mini:px-[4px] mini:text-[12px]">〜</span>

                                    <div className="relative before:content-[''] before:absolute before:top-1/2 before:right-[10px] before:-translate-y-1/2 before:w-[11px] before:h-[16px] before:bg-[url('/common/selectArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain mini:before:right-[6px] mini:before:w-[8px] mini:before:h-[12px]">
                                        <select className="w-[72px] h-[40px] p-[8px] rounded border border-darkGray5 bg-white appearance-none text-[14px] mini:w-[50px] mini:p-[8px] mini:text-[12px] lg:w-[70px] lg:text-[16px]">
                                            <option value="">時間</option>
                                            <option value="00">00</option>
                                            <option value="01">01</option>
                                            <option value="02">02</option>
                                            <option value="03">03</option>
                                            <option value="04">04</option>
                                            <option value="05">05</option>
                                            <option value="06">06</option>
                                            <option value="07">07</option>
                                            <option value="08">08</option>
                                            <option value="09">09</option>
                                            <option value="10">10</option>
                                            <option value="11">11</option>
                                            <option value="12">12</option>
                                            <option value="13">13</option>
                                            <option value="14">14</option>
                                            <option value="15">15</option>
                                            <option value="16">16</option>
                                            <option value="17">17</option>
                                            <option value="18">18</option>
                                            <option value="19">19</option>
                                            <option value="20">20</option>
                                            <option value="21">21</option>
                                            <option value="22">22</option>
                                            <option value="23">23</option>
                                        </select>
                                    </div>

                                    <span>：</span>

                                    <div className="relative before:content-[''] before:absolute before:top-1/2 before:right-[10px] before:-translate-y-1/2 before:w-[11px] before:h-[16px] before:bg-[url('/common/selectArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain mini:before:right-[6px] mini:before:w-[8px] mini:before:h-[12px]">
                                        <select className="w-[72px] h-[40px] p-[8px] rounded border border-darkGray5 bg-white appearance-none text-[14px] mini:w-[50px] mini:p-[8px] mini:text-[12px] lg:w-[70px] lg:text-[16px]">
                                            <option value="">分</option>
                                            <option value="00">00</option>
                                            <option value="15">15</option>
                                            <option value="30">30</option>
                                            <option value="45">45</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div className="py-[24px] border-b border-lightGray4">
                                <div className="flex items-center justify-start gap-x-[62px]">
                                    <div className="w-[175px]">
                                        <h2 className="text-[14px] font-bold lg:text-[18px]">利用人数</h2>
                                    </div>
                                    <div className="flex items-center gap-x-[9px]">
                                        <div className="relative before:content-[''] before:absolute before:top-1/2 before:right-[10px] before:-translate-y-1/2 before:w-[11px] before:h-[16px] before:bg-[url('/common/selectArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain mini:before:right-[6px] mini:before:w-[8px] mini:before:h-[12px]">
                                            <select className="w-[72px] h-[40px] p-[8px] rounded border border-darkGray5 bg-white appearance-none text-[14px] mini:w-[50px] mini:p-[8px] mini:text-[12px] lg:w-[70px] lg:text-[16px]">
                                                <option value="4">1</option>
                                                <option value="4">2</option>
                                                <option value="4">3</option>
                                                <option value="4">4</option>
                                            </select>
                                        </div>
                                        <span>人</span>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-[24px]">
                                <h2 className="text-[14px] font-bold lg:text-[18px]">スタジオ基本料金</h2>
                                <div className="flex mt-[16px]">
                                    <p className="w-[80px]  font-semibold mr-[14px] whitespace-nowrap text-sm lg:text-base lg:w-[220px] lg:mr-[80px]">通常料金</p>
                                    <div className="flex justify-between gap-x-[20px] w-full">
                                        <div className="">
                                            <span className="text-sm lg:text-base">¥15,400</span> / <span className="text-sm lg:text-base">2時間</span>
                                        </div>
                                        <div className="">
                                            <span className="text-accent text-[16px] font-semibold text-sm lg:text-base">予約可能</span>
                                            <span className="text-accent text-[16px] font-semibold">⚪︎</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="res-info-form__submit-area js-show fixed bottom-0 left-0 w-full bg-white transition-all duration-300 ease opacity-0 z-[100] border-t border-lightGray4">
                                <div className="flex flex-col items-start justify-between gap-y-5 p-5 max-w-[800px] mx-auto border-t border-lightGray4 lg:flex-row lg:items-center lg:gap-x-5 lg:px-5 lg:py-10">
                                    <div className="text-accent text-sm font-light">
                                        <button className="relative pl-4 transition-opacity duration-300 ease hover:opacity-70 before:content-[''] before:absolute before:top-1/2 before:left-0 before:-translate-y-1/2 before:w-2 before:h-[13px] before:bg-[url('/common/prevArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain">閉じる</button>
                                    </div>
                                    <div className="w-full lg:max-w-[300px]">
                                        <button className="res-info-form__submit p-4 bg-accent w-full h-full text-white text-[18px] font-semibold tracking-[1.2px] rounded transition-all duration-300 ease border border-accent hover:bg-white hover:text-accent">選択の日時で予約する</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </ReservationPro>
        </>
    );
}
