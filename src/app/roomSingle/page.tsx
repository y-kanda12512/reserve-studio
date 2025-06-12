export default function roomSinglePage() {
    return (
        <div className="pt-[74px] pb-[80px] lg:pt-[71px] lg:pb-[108px]">
            <div className="mx-auto px-4 sm:px-6 md:px-8 lg:px-5 max-w-[min(calc(374px+28px),100%)] sm:max-w-[min(calc(500px+28px),100%)] md:max-w-[min(calc(640px+40px),100%)] lg:max-w-[min(calc(1200px+40px),100%)]">
                <div className="flex flex-col gap-[12px] lg:flex-row lg:justify-between">
                    <nav className="flex flex-wrap lg:pt-[9px]">
                        <a href="#" className="relative mr-[20px] last:mr-0 text-sm font-light text-[#343648] transition-opacity hover:opacity-70 after:content-['>'] after:absolute after:top-1/2 after:-translate-y-1/2 after:right-[-16px]">
                            スタジオを探す
                        </a>
                        <a href="#" className="relative mr-[20px] last:mr-0 text-sm font-light text-[#343648] transition-opacity hover:opacity-70 after:content-['>'] after:absolute after:top-1/2 after:-translate-y-1/2 after:right-[-16px]">
                            池袋
                        </a>
                        <a href="#" className="relative mr-[20px] last:mr-0 text-sm font-light text-[#343648] transition-opacity hover:opacity-70 after:content-['>'] after:absolute after:top-1/2 after:-translate-y-1/2 after:right-[-16px]">
                            BASS ON TOP 池袋西口店
                        </a>
                        <span className="text-sm font-light text-[#343648] pointer-events-none">1 Studio</span>
                    </nav>
                </div>

                <div className="relative mt-[24px] py-[24px] border-y border-[#e5e5e5] lg:py-[11px] lg:px-[14px]">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                        <div className="flex flex-col lg:flex-row lg:items-center lg:gap-[14px]">
                            <h1 className="text-[16px] font-semibold max-w-[300px] sm:max-w-[200px] lg:max-w-[400px]">BASS ON TOP 池袋西口店 1 Studio</h1>
                            <div className="flex items-center gap-[4px] mt-[4px] lg:mt-0">
                                <div className="flex mr-[10px]">
                                    <img src="./img/star.png" alt="星" className="w-[20px]" />
                                    <img src="./img/star.png" alt="星" className="w-[20px]" />
                                    <img src="./img/star.png" alt="星" className="w-[20px]" />
                                    <img src="./img/star.png" alt="星" className="w-[20px]" />
                                    <img src="./img/star.png" alt="星" className="w-[20px]" />
                                </div>
                                <div className="font-semibold">4.4</div>
                                <div>(16件)</div>
                            </div>
                        </div>
                        <p className="mt-[8px] text-[14px] leading-[1.5] overflow-hidden line-clamp-1 lg:mt-0 lg:text-[16px]">池袋西口店はJR池袋駅から徒歩3分、池袋駅地下道（西側）1a出口から徒歩30...</p>
                    </div>
                    <a href="#" className="absolute top-[24px] right-[20px] lg:top-1/2 lg:right-0 lg:-translate-y-1/2">
                        <img src="./img/like-single.png" alt="ハートマーク" className="w-[28px] h-[25px]" />
                    </a>
                </div>

                <div>
                    <main className="w-full lg:w-[66.833%]">
                        <div className="rounded-[6px] overflow-hidden">
                            <img src="./img/single-thumbnail.png" alt="店舗シングルページ" className="w-full h-auto object-cover" />
                        </div>

                        <div className="flex justify-between flex-nowrap gap-[12px] mt-[20px]">
                            <img src="./img/single-thumbnail.png" alt="" className="rounded-[6px] w-[32%] h-[70px] object-cover sm:h-[120px] md:h-[150px] lg:h-[480px]" />
                        </div>

                        <p className="mt-[14px] text-[14px] font-light leading-[1.5] lg:mt-[24px] lg:text-[16px]">池袋西口店はJR池袋駅から徒歩3分、池袋駅地下道（西側）1a出口から徒歩30秒。…</p>

                        <section className="mt-[36px] lg:mt-[48px]">
                            <h2 className="text-[18px] font-semibold pb-[8px] border-b border-[#e5e5e5] lg:text-[20px] lg:pb-[14px]">店舗情報</h2>
                            <ul className="mt-[14px] flex flex-col gap-[17px]">
                                <li className="flex gap-[40px]">
                                    <div className="w-[64px] flex-shrink-0 text-[14px] lg:text-[16px]">店舗名</div>
                                    <div className="text-[14px] lg:text-[16px]">池袋西口店</div>
                                </li>
                                <li className="flex gap-[40px]">
                                    <div className="w-[64px] flex-shrink-0 text-[14px] lg:text-[16px]">営業時間</div>
                                    <div className="text-[14px] lg:text-[16px]">24h</div>
                                </li>
                                <li className="flex gap-[40px]">
                                    <div className="w-[64px] flex-shrink-0 text-[14px] lg:text-[16px]">所在地</div>
                                    <div className="text-[14px] lg:text-[16px]">東京都豊島区西池袋3-30-13 西池袋岸野ビル4F</div>
                                </li>
                                <li className="flex gap-[40px]">
                                    <div className="w-[64px] flex-shrink-0 text-[14px] lg:text-[16px]">電話番号</div>
                                    <div className="text-[14px] lg:text-[16px]">03-5992-7720</div>
                                </li>
                            </ul>
                        </section>

                        <section className="mt-[24px] lg:mt-[40px]">
                            <h2 className="text-[18px] font-semibold pb-[8px] border-b border-[#e5e5e5] lg:text-[20px] lg:pb-[14px]">設備・備品・サービス</h2>
                            <div className="mt-[14px] flex flex-wrap justify-start gap-[14px] pr-[19px] lg:gap-[40px]">
                                <div className="flex flex-col items-center gap-[8px] max-w-[76px] px-[8px]">
                                    <div className="overflow-hidden">
                                        <img src="./img/like.png" alt="個室" className="w-[60px] aspect-square object-cover" />
                                    </div>
                                    <div className="text-[14px] text-center">個室(壁・扉あり)</div>
                                </div>
                                <div className="flex flex-col items-center gap-[8px] max-w-[76px] px-[8px]">
                                    <div className="overflow-hidden">
                                        <img src="./img/like.png" alt="個室" className="w-[60px] aspect-square object-cover" />
                                    </div>
                                    <div className="text-[14px] text-center">個室(壁・扉あり)</div>
                                </div>
                                <div className="flex flex-col items-center gap-[8px] max-w-[76px] px-[8px]">
                                    <div className="overflow-hidden">
                                        <img src="./img/like.png" alt="個室" className="w-[60px] aspect-square object-cover" />
                                    </div>
                                    <div className="text-[14px] text-center">個室(壁・扉あり)</div>
                                </div>
                                <div className="flex flex-col items-center gap-[8px] max-w-[76px] px-[8px]">
                                    <div className="overflow-hidden">
                                        <img src="./img/like.png" alt="個室" className="w-[60px] aspect-square object-cover" />
                                    </div>
                                    <div className="text-[14px] text-center">個室(壁・扉あり)</div>
                                </div>
                                <div className="flex flex-col items-center gap-[8px] max-w-[76px] px-[8px]">
                                    <div className="overflow-hidden">
                                        <img src="./img/like.png" alt="個室" className="w-[60px] aspect-square object-cover" />
                                    </div>
                                    <div className="text-[14px] text-center">個室(壁・扉あり)</div>
                                </div>
                                <div className="flex flex-col items-center gap-[8px] max-w-[76px] px-[8px]">
                                    <div className="overflow-hidden">
                                        <img src="./img/like.png" alt="個室" className="w-[60px] aspect-square object-cover" />
                                    </div>
                                    <div className="text-[14px] text-center">個室(壁・扉あり)</div>
                                </div>
                            </div>
                        </section>

                        <section className="mt-[24px] lg:mt-[40px]">
                            <h2 className="text-[18px] font-semibold pb-[8px] border-b border-[#e5e5e5] lg:text-[20px] lg:pb-[14px]">アクセス</h2>
                            <div className="mt-[14px]">
                                <img src="./img/studio-map.png" alt="地図" className="w-full h-auto rounded-[6px]" />
                            </div>
                        </section>

                        <section className="mt-[24px]">
                            <h2 className="text-[18px] font-semibold pb-[8px] lg:pb-0">電車でのアクセス</h2>
                            <div className="mt-[14px] text-[14px] lg:text-[16px]">
                                <p>
                                    各線「池袋駅」西口から徒歩3分
                                    <br />
                                    地下連絡通路を通り「1a出口」を出て斜め左に徒歩30秒
                                    <br />
                                    1階にパチンコ店 FEVER(旧ATARIYA)が入っているビルの4階。
                                    <br />
                                    <span className="block text-[12px] font-light text-red-500 lg:text-[14px] mt-[4px]">
                                        2021年1月6日(木)～2026年1月31日（土）(予定)
                                        <br />
                                        ご不便おかけいたしますがご理解とご協力をお願いいたします。
                                    </span>
                                </p>
                            </div>
                        </section>

                        <section className="mt-[24px]">
                            <h2 className="text-[18px] font-semibold">お車でのアクセス</h2>
                            <div className="mt-[14px] text-[14px] lg:text-[16px]">
                                駅前の西口五差路を池袋マルイ跡地側に曲がり
                                <br />
                                一つ目の信号を右折
                            </div>
                        </section>
                    </main>

                    <aside className="w-full lg:w-[31.167%]">
                        <div id="reservation-action" className="bg-white flex flex-col space-y-[14px] py-[20px] px-[20px] fixed bottom-0 left-0 lg:static lg:bg-transparent lg:py-0 lg:px-0">
                            <p className="text-[14px] font-semibold hidden lg:block">BASS ON TOP 池袋西口店</p>
                            <div className="flex flex-col space-y-[14px]">
                                <div className="flex flex-col space-y-[4px]">
                                    <p className="hidden lg:block text-[11px] font-light text-[#343648]">料金</p>
                                    <div className="flex items-end gap-[8px]">
                                        <p className="text-[18px] font-semibold text-[#3c5ada]">¥5,940〜</p>
                                        <p className="text-[12px] font-light text-[#3c5ada]">/時間</p>
                                    </div>
                                </div>
                            </div>
                            <div className="hidden lg:flex flex-wrap gap-[8px] mt-[24px] max-w-[220px]">
                                <span className="px-[2px] py-[8px] bg-[#d9d9d9] text-[12px] font-light text-[#343648] rounded-[2px]">8部屋</span>
                                <span className="px-[2px] py-[8px] bg-[#d9d9d9] text-[12px] font-light text-[#343648] rounded-[2px]">バンドスタジオ</span>
                                <span className="px-[2px] py-[8px] bg-[#d9d9d9] text-[12px] font-light text-[#343648] rounded-[2px]">24時間</span>
                                <span className="px-[2px] py-[8px] bg-[#d9d9d9] text-[12px] font-light text-[#343648] rounded-[2px]">東京都</span>
                                <span className="px-[2px] py-[8px] bg-[#d9d9d9] text-[12px] font-light text-[#343648] rounded-[2px]">池袋</span>
                            </div>
                            <div className="w-full lg:mt-[24px]">
                                <button type="submit" className="w-full py-[17px] bg-[#3c5ada] text-white font-semibold letter-spacing-[1.2px] rounded-[6px] border border-[#3c5ada] transition-all duration-300 ease hover:bg-white hover:text-[#3c5ada]">
                                    予約へ進む
                                </button>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}
