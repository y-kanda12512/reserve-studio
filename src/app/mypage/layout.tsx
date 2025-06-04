export default function MypageLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            {/* パンくず設置箇所 */}
            <div className="flex flex-col lg:flex-row justify-between items-start gap-y-8 mt-6 lg:gap-x-5">
                <main className="lg:w-[70%]">{children}</main>
                <aside className="w-full lg:w-[26.6667%]">
                    <div className="pt-7 pr-3.5 pb-3.5 pl-3.5 border border-lightGray4 rounded-md">
                        <h2 className="p-3.5 text-[18px] font-semibold">マイページ</h2>
                        <ul>
                            <li className="border-t border-lightGray4">
                                <a href="" className="block p-3.5 transition-opacity duration-300 ease hover:opacity-70">
                                    予約情報
                                </a>
                            </li>
                            <li className="border-t border-lightGray4">
                                <a href="" className="block p-3.5 transition-opacity duration-300 ease hover:opacity-70">
                                    お気に入り
                                </a>
                            </li>
                            <li className="border-t border-lightGray4">
                                <a href="" className="block p-3.5 transition-opacity duration-300 ease hover:opacity-70">
                                    アカウント
                                </a>
                            </li>
                            <li className="border-t border-lightGray4">
                                <a href="" className="block p-3.5 transition-opacity duration-300 ease hover:opacity-70">
                                    メッセージ<span className="inline-block ml-3 w-6 h-6 px-[7px] py-[5px] text-white bg-notification rounded-full text-[13px] font-bold leading-[14px]">2</span>
                                </a>
                            </li>
                            <li className="border-t border-lightGray4">
                                <a href="" className="block p-3.5 transition-opacity duration-300 ease hover:opacity-70">
                                    ログアウト
                                </a>
                            </li>
                        </ul>
                    </div>
                </aside>
            </div>
        </>
    );
}
