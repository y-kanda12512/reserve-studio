"use client";

import { Button } from "@/components/elements/button/Button";
import { useCurrentUserInfo } from "@/contexts/CurrentUserInfoContext";
import Image from "next/image";

export default function MypageReservations() {
    const { currentUserInfo } = useCurrentUserInfo();

    return (
        <>
            <h1 className="text-lg font-semibold text-center lg:text-2xl">
                <span>
                    {currentUserInfo?.firstName} {currentUserInfo?.firstName}
                </span>
                <span>の予約情報</span>
            </h1>
            <div className="mt-6">
                <div className="flex justify-end items-center gap-x-2.5 mt-1 text-darkGray2 text-sm font-light">
                    <div className="text-darkGray2 text-sm font-light">表示期間：</div>
                    <div className="relative w-fit h-fit text-darkGray2 text-sm font-light before:content-[''] before:absolute before:top-1/2 before:right-[2px] before:-translate-y-1/2 before:z-10 before:w-0 before:h-0 before:border-solid before:border-t-[7px] before:border-r-[5.5px] before:border-b-0 before:border-l-[5.5px] before:border-t-black before:border-r-transparent before:border-b-transparent before:border-l-transparent">
                        <select name="" id="" className="pt-1 pr-[19px] pb-1 pl-1 border-none appearance-none bg-transparent">
                            <option value="all">全ての期間</option>
                            <option value="asc">日付が新しい順</option>
                            <option value="desc">日付が古い順</option>
                        </select>
                    </div>
                </div>
                <div className="mt-4">
                    <div className="flex">
                        <button type="button" className="w-1/3 p-2 text-sm border border-accent text-accent bg-white transition-colors duration-300 ease rounded-l-[4px] hover:bg-accent hover:text-whitet lg:p-[13px] lg:text-base">
                            予約中
                        </button>
                        <button type="button" className="w-1/3 p-2 text-sm border border-accent text-accent bg-white transition-colors duration-300 ease rounded-l-[4px] hover:bg-accent hover:text-whitet lg:p-[13px] lg:text-base">
                            利用済み
                        </button>
                        <button type="button" className="w-1/3 p-2 text-sm border border-accent rounded-r-[4px] bg-accent text-white pointer-events-none lg:p-[13px] lg:text-base">
                            キャンセル済み
                        </button>
                    </div>

                    <ul className="flex flex-col mt-4">
                        <li>
                            <div className="flex items-start justify-between gap-x-[30px] flex-col lg:flex-row">
                                <Image src="/common/studio1.png" alt="スタジオ画像" width={300} height={200} className="w-full h-full rounded-[6px] object-cover lg:w-[300px] lg:h-[200px]" />
                                <div className="w-full mt-6 lg:flex-grow">
                                    <div className="flex justify-between border-t border-lightGray4 flex-col lg:flex-row">
                                        <div className="flex items-center gap-x-[12px] pt-[14px] pr-[14px] pb-[14px] pl-0 flex-grow">
                                            <div className="w-[60px] flex-shrink-0 text-darkGray2 text-sm font-light">予約番号</div>
                                            <div className="w-full flex justify-between items-center text-sm">SBY007617</div>
                                        </div>
                                        <div className="flex items-center gap-x-[12px] pt-[14px] pr-[14px] pb-[14px] pl-0 flex-grow">
                                            <div className="w-[60px] flex-shrink-0 text-darkGray2 text-sm font-light">エリア</div>
                                            <div className="w-full flex justify-between items-center text-sm">東京都/西池袋</div>
                                        </div>
                                    </div>
                                    <div className="flex justify-between border-t border-lightGray4">
                                        <div className="flex items-center gap-x-[12px] pt-[14px] pr-[14px] pb-[14px] pl-0 flex-grow">
                                            <div className="w-[60px] flex-shrink-0 text-darkGray2 text-sm font-light">予約日時</div>
                                            <div className="w-full flex justify-between items-center text-sm">
                                                <div className="font-semibold">2024年11/11(月) 18:00 〜 22:00</div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex justify-between border-t border-lightGray4">
                                        <div className="flex items-center gap-x-[12px] pt-[14px] pr-[14px] pb-[14px] pl-0 flex-grow">
                                            <div className="w-[60px] flex-shrink-0 text-darkGray2 text-sm font-light">店舗名</div>
                                            <div className="w-full flex justify-between items-center text-sm">
                                                <div className="flex items-center justify-between gap-x-[20px] w-full">
                                                    <a href="" className="text-accent font-semibold transition-opacity duration-300 ease hover:opacity-70">
                                                        BASS ON TOP 池袋西口店
                                                    </a>
                                                    <div>03-5992-7720</div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex justify-between border-t border-lightGray4">
                                        <div className="flex items-center gap-x-[12px] pt-[14px] pr-[14px] pb-[14px] pl-0 flex-grow">
                                            <div className="w-[60px] flex-shrink-0 text-darkGray2 text-sm font-light">予約内容</div>
                                            <div className="w-full flex justify-between items-center text-sm">1 Studio</div>
                                        </div>
                                        <div className="w-1/2 p-[14px] border-l border-lightGray4 flex items-center gap-x-[12px]">
                                            <div className="w-[60px] flex-shrink-0 text-darkGray2 text-sm font-light">人数</div>
                                            <div className="w-full flex justify-between items-center text-sm">4名</div>
                                        </div>
                                    </div>
                                    <div className="flex justify-between border-t border-lightGray4 flex-col lg:flex-row">
                                        <div className="flex items-center gap-x-[12px] pt-[14px] pr-[14px] pb-[14px] pl-0 flex-grow">
                                            <div className="w-[60px] flex-shrink-0 text-darkGray2 text-sm font-light">支払金額</div>
                                            <div className="w-full flex justify-between items-center text-sm">
                                                <div className="flex items-center gap-1">
                                                    <span className="text-[18px] font-semibold">¥3,420</span>
                                                    <span className="text-xs font-light">(税込)</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex justify-between border-t border-lightGray4 items-center pt-[14px] pr-[14px] pb-[14px] pl-0">
                                            <div className="w-[60px] flex-shrink-0 text-darkGray2 text-sm font-light">決済方法</div>
                                            <div className="w-full flex justify-between items-center text-sm">オンラインカード決済</div>
                                        </div>
                                    </div>
                                    <div className="flex justify-between flex-col border-t border-lightGray4 mt-4 lg:flex-row lg:mt-6">
                                        <div className="w-full lg:w-[48.627%]">
                                            <Button>詳細を見る</Button>
                                        </div>
                                        <div className="w-full lg:w-[48.627%] mt-4 lg:mt-0">
                                            <Button intent="confirm">予約の取り消し</Button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </li>
                    </ul>
                    <div className="mt-6">
                        <div className="text-black text-[13px] font-light leading-normal">3件中 3件を表示</div>
                    </div>
                </div>
            </div>
        </>
    );
}
