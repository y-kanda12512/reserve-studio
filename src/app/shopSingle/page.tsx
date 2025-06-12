export default function shopSinglePage() {
    return (
        <div className="pt-[74px] pb-[80px] lg:pt-[71px] lg:pb-[108px]">
            <div className="mx-auto px-4 sm:px-6 md:px-8 lg:px-5 max-w-[min(calc(374px+28px),100%)] sm:max-w-[min(calc(500px+28px),100%)] md:max-w-[min(calc(640px+40px),100%)] lg:max-w-[min(calc(1200px+40px),100%)]">
                <div className="flex flex-col gap-3 lg:flex-row lg:justify-between">
                    <nav className="flex flex-wrap lg:pt-2.5">
                        <span className="relative inline-block mr-5 last:mr-0 last:after:content-none after:content-['>'] after:absolute after:top-1/2 after:right-[-16px] after:-translate-y-1/2 text-[#343648] text-sm font-light">
                            <a href="#" className="transition-opacity hover:opacity-70 text-[#343648] text-sm font-light pointer-events-auto">
                                スタジオを探す
                            </a>
                        </span>
                        <span className="relative inline-block mr-5 last:mr-0 last:after:content-none after:content-['>'] after:absolute after:top-1/2 after:right-[-16px] after:-translate-y-1/2 text-[#343648] text-sm font-light">
                            <a href="#" className="transition-opacity hover:opacity-70 text-[#343648] text-sm font-light pointer-events-auto">
                                池袋
                            </a>
                        </span>
                        <span className="relative inline-block last:mr-0">
                            <a href="#" className="transition-opacity hover:opacity-70 text-[#343648] text-sm font-light pointer-events-none">
                                BASS ON TOP 池袋西口店
                            </a>
                        </span>
                    </nav>
                </div>

                <div className="relative mt-6 py-6 border-y border-gray-200 lg:py-[11px] lg:py-[14px]">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                        <div className="flex flex-col lg:flex-row lg:items-center lg:gap-3.5">
                            <h1 className="text-base font-semibold max-w-[300px] sm:max-w-[200px] lg:max-w-[400px]">BASS ON TOP 池袋西口店</h1>
                            <div className="flex items-center gap-1 ml-0 lg:ml-4">
                                <div className="flex mr-2.5">
                                    <img src="./img/star.png" alt="星" className="w-5" />
                                    <img src="./img/star.png" alt="星" className="w-5" />
                                    <img src="./img/star.png" alt="星" className="w-5" />
                                    <img src="./img/star.png" alt="星" className="w-5" />
                                    <img src="./img/star.png" alt="星" className="w-5" />
                                </div>
                                <div className="font-semibold">4.4</div>
                                <div>(16件)</div>
                            </div>
                        </div>
                        <p className="mt-2 text-sm leading-relaxed overflow-hidden line-clamp-1 lg:mt-0 lg:text-base">池袋西口店はJR池袋駅から徒歩3分、池袋駅地下道（西側）1a出口から徒歩30...</p>
                    </div>
                    <div className="absolute top-6 right-5 lg:top-1/2 lg:right-0 lg:-translate-y-1/2 w-fit">
                        <a href="#">
                            <img src="./img/like-single.png" alt="ハートマーク" className="w-7 h-6" />
                        </a>
                    </div>
                </div>

                <div className="mt-6 flex flex-col gap-5 lg:flex-row lg:gap-5">
                    <main className="w-full lg:w-[66.83%]">
                        <div className="rounded-md overflow-hidden">
                            <img src="./img/single-thumbnail.png" alt="店舗シングルページ" className="w-full block" />
                        </div>
                        <p className="mt-3.5 text-sm font-light leading-relaxed lg:mt-6 lg:text-base">池袋西口店はJR池袋駅から徒歩3分、池袋駅地下道（西側）1a出口から徒歩30秒。バンドスタジオ8部屋、...</p>

                        <section className="mt-9 lg:mt-12">
                            <h2 className="text-lg font-semibold pb-2 border-b border-gray-200 lg:text-xl lg:pb-3.5">店舗情報</h2>
                            <ul className="mt-3.5 flex flex-col space-y-4.5">
                                <li className="flex gap-10">
                                    <div className="w-16 flex-shrink-0 text-sm lg:text-base">店舗名</div>
                                    <div className="text-sm lg:text-base">池袋西口店</div>
                                </li>
                                <li className="flex gap-10">
                                    <div className="w-16 flex-shrink-0 text-sm lg:text-base">営業時間</div>
                                    <div className="text-sm lg:text-base">24h</div>
                                </li>
                                <li className="flex gap-10">
                                    <div className="w-16 flex-shrink-0 text-sm lg:text-base">所在地</div>
                                    <div className="text-sm lg:text-base">東京都豊島区西池袋3-30-13 西池袋岸野ビル4F</div>
                                </li>
                                <li className="flex gap-10">
                                    <div className="w-16 flex-shrink-0 text-sm lg:text-base">電話番号</div>
                                    <div className="text-sm lg:text-base">03-5992-7720</div>
                                </li>
                            </ul>
                        </section>

                        <section className="mt-9 lg:mt-12">
                            <h2 className="text-lg font-semibold pb-2 border-b border-gray-200 lg:text-xl lg:pb-[14px]">設備・備品・サービス</h2>
                            <div className="mt-3.5">
                                <div className="flex flex-wrap gap-x-3.5 gap-y-5 pr-5 lg:gap-x-10 lg:pr-0">
                                    <div className="flex flex-col items-center gap-2 max-w-[76px] px-2">
                                        <div className="w-[60px] aspect-square overflow-hidden rounded-md">
                                            <img src="./img/like.png" alt="" className="w-full h-full object-contain" />
                                        </div>
                                        <div className="text-sm text-center">個室(壁・扉あり)</div>
                                    </div>
                                    <div className="flex flex-col items-center gap-2 max-w-[76px] px-2">
                                        <div className="w-[60px] aspect-square overflow-hidden rounded-md">
                                            <img src="./img/like.png" alt="" className="w-full h-full object-contain" />
                                        </div>
                                        <div className="text-sm text-center">トイレ</div>
                                    </div>
                                    <div className="flex flex-col items-center gap-2 max-w-[76px] px-2">
                                        <div className="w-[60px] aspect-square overflow-hidden rounded-md">
                                            <img src="./img/like.png" alt="" className="w-full h-full object-contain" />
                                        </div>
                                        <div className="text-sm text-center">電源</div>
                                    </div>
                                    <div className="flex flex-col items-center gap-2 max-w-[76px] px-2">
                                        <div className="w-[60px] aspect-square overflow-hidden rounded-md">
                                            <img src="./img/like.png" alt="" className="w-full h-full object-contain" />
                                        </div>
                                        <div className="text-sm text-center">エアコン</div>
                                    </div>
                                    <div className="flex flex-col items-center gap-2 max-w-[76px] px-2">
                                        <div className="w-[60px] aspect-square overflow-hidden rounded-md">
                                            <img src="./img/like.png" alt="" className="w-full h-full object-contain" />
                                        </div>
                                        <div className="text-sm text-center">飲食可</div>
                                    </div>
                                    <div className="flex flex-col items-center gap-2 max-w-[76px] px-2">
                                        <div className="w-[60px] aspect-square overflow-hidden rounded-md">
                                            <img src="./img/like.png" alt="" className="w-full h-full object-contain" />
                                        </div>
                                        <div className="text-sm text-center">ゴミ処理おまかせ</div>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <section className="mt-9 lg:mt-12">
                            <h2 className="text-lg font-semibold pb-2 border-b border-gray-200 lg:text-xl lg:pb-[14px]">アクセス</h2>
                            <div className="mt-3.5">
                                <img src="./img/studio-map.png" alt="地図" className="w-full h-auto rounded-md" />
                            </div>
                        </section>

                        <section className="mt-9 lg:mt-12">
                            <h2 className="text-lg font-semibold lg:text-xl">電車でのアクセス</h2>
                            <div className="mt-3.5 text-sm lg:text-base leading-relaxed">
                                <p>
                                    各線「池袋駅」西口から徒歩3分
                                    <br />
                                    地下連絡通路を通り「1a出口」を出て斜め左に徒歩30秒
                                    <br />
                                    1階にパチンコ店 FEVER(旧ATARIYA)が入っているビルの4階。
                                    <br />
                                    下記の期間は工事のため最寄出口が 出入口1b 及び 出入口C7 となります。
                                    <span className="block text-red-500 text-xs lg:text-sm mt-2">
                                        2021年1月6日(木)～2026年1月31日（土）(予定)
                                        <br />
                                        ご不便おかけいたしますがご理解とご協力をお願いいたします。
                                    </span>
                                </p>
                            </div>
                        </section>

                        <section className="mt-9 lg:mt-12">
                            <h2 className="text-lg font-semibold lg:text-xl">お車でのアクセス</h2>
                            <div className="mt-3.5 text-sm lg:text-base leading-relaxed">
                                駅前の西口五差路を池袋マルイ跡地側に曲がり
                                <br />
                                一つ目の信号を右折
                            </div>
                        </section>
                    </main>

                    <aside className="block lg:hidden mt-6">
                        <h2 className="text-lg font-semibold pb-2 border-b border-gray-200">スタジオ選択</h2>
                        <div className="mt-3.5 flex flex-wrap gap-x-[calc((14/374)*100%)] gap-y-2">
                            <a href="#" className="relative rounded-[12px] overflow-hidden w-[calc((180/374)*100%)]">
                                <img src="./img/studio-single-1.png" alt="" className="w-full object-cover" />
                                <div className="absolute inset-0 bg-black bg-opacity-60 flex flex-col items-center justify-center gap-3 p-3 text-white text-center">
                                    <span className="block font-bold text-xl">12345667</span>
                                    <span className="block text-sm">11帖</span>
                                </div>
                            </a>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
}
