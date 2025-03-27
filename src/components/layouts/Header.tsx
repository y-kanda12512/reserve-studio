import Image from "next/image";
import Script from "next/script";

export default function Header() {
    return (
        <>
            <Script src="/js/drawerAnimation.js" strategy="afterInteractive"></Script>
            <header className="w-full fixed left-0 top-0 bg-[rgba(0,0,0,0.85)] z-[100]">
                <div className="flex justify-between items-center py-[9px] px-[24px] lg:px-[14px]">
                    <a href="/" className="text-white transition-opacity duration-300 ease hover:opacity-70">
                        <Image src="/common/blastOut.png" alt="Blast Out" width={105} height={32} className="rounded-lg shadow-lg w-[105px] h-[32px] object-contain lg:w-[125px] lg:h-[38px]" />
                    </a>
                    <nav className="hidden lg:block">
                        <ul className="flex gap-x-[24px]">
                            <li>
                                <a href="#" className="text-white transition-colors duration-300 ease hover:text-lightGray1">
                                    ヘルプ
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-white transition-colors duration-300 ease hover:text-lightGray1">
                                    ログイン
                                </a>
                            </li>
                            <li>
                                <a href="#" className="text-white transition-colors duration-300 ease hover:text-lightGray1">
                                    新規登録
                                </a>
                            </li>
                        </ul>
                    </nav>
                    <button className="drawer__icon lg:hidden">
                        <Image className="w-6 h-4" width={24} height={16} src="/common/drawerOpenIcon.png" alt="ドロワーアイコン" />
                    </button>
                </div>
            </header>

            <div className="drawer-background w-full h-full fixed top-0 right-0 bg-black bg-opacity-40 z-[101] invisible opacity-0 transition-all duration-300 ease"></div>

            <div className="drawer w-full h-full max-w-[378px] fixed top-0 right-0 bg-black z-[102] transform translate-x-full transition-transform duration-300 ease">
                <div className="flex justify-between items-center pt-[40px] pr-[29px] pb-[24px] pl-[14px]">
                    <a href="/">
                        <Image className="object-contain w-[194px] h-[58px]" width={194} height={58} src="/common/BlastOut.png" alt="BlastOut" />
                    </a>
                    <button className="drawer__head-close">
                        <Image className="w-4 h-4" width={16} height={16} src="/common/drawerCloseIcon.png" alt="バツ印アイコン" />
                    </button>
                </div>
                <div className="drawer__body">
                    <ul className="flex flex-col gap-y-6 py-6 px-[14px] border-t border-t-lightGray4">
                        <li>
                            <a className="text-[18px] text-white pr-5" href="">
                                ログイン
                            </a>
                        </li>
                        <li>
                            <a className="text-[18px] text-white pr-5" href="">
                                新規登録
                            </a>
                        </li>
                    </ul>
                    <ul className="flex flex-col gap-y-6 py-6 px-[14px] border-t border-t-lightGray4">
                        <li>
                            <a className="text-[18px] text-white pr-5" href="">
                                ヘルプ
                            </a>
                        </li>
                    </ul>
                    {/*
                 <ul className="drawer__list">
                    <li><a href="">マイページ</a></li>
                    <li><a href="">予約確認</a></li>
                    <li><a href="">閲覧履歴</a></li>
                </ul>
                <ul className="drawer__list">
                    <li><a className="text-[18px] text-white pr-5" href="">ヘルプ</a></li>
                    <li><a className="text-[18px] text-white pr-5" href="">ログアウト</a></li>
                </ul>  */}
                </div>
            </div>

            <div className="hidden drawer">
                <div className="drawer__body">
                    <ul className="drawer__list">
                        <li>
                            <a href="">トップ</a>
                        </li>
                        <li>
                            <a href="">トップ</a>
                        </li>
                        <li>
                            <a href="">トップ</a>
                        </li>
                    </ul>
                    <a href="" className="drawer__btn">
                        お問い合わせ
                    </a>
                </div>
            </div>
        </>
    );
}
