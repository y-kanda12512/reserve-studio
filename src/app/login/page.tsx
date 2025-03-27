import Image from "next/image";

export default function LoginPage() {
    return (
        <div className="py-[136px]">
            <div className="w-full mx-auto px-[20px] max-w-[calc(354px+40px)] lg:max-w-[calc(426px+40px)]">
                <h1>
                    <Image src="/loginSignup/blastOutLogoBlack.png" alt="BlastOut" width={239} height={72} className="w-[239px] h-[72px] object-contain lg:w-[426px] lg:h-[128px] mx-auto" />
                </h1>
                <p className="mt-[24px] text-center text-[14px] font-semibold lg:text-[24px] lg:mt-[48px]">ログイン</p>
                <div className="mt-[24px] lg:mt-[40px]">
                    <div className="flex flex-col gap-y-[20px] font-semibold lg:gap-y-[24px]">
                        <button className="flex items-center justify-center gap-x-[15px] p-[15px] border border-darkGray5 rounded-[10px] transition-opacity duration-300 hover:opacity-70 text-[20px] font-medium">
                            <Image src="/loginSignup/googleIcon.png" alt="" width={24} height={24} className="w-[24px] h-[24px] object-contain" />
                            <span className="text text-[20px] font-[Roboto] text-black/[0.54]">Googleで続行する</span>
                        </button>
                        <button className="flex items-center justify-center gap-x-[15px] p-[15px] bg-black border border-black rounded-[10px] transition-opacity duration-300 hover:opacity-70 text-[20px] font-medium">
                            <Image src="/loginSignup/appleIcon.png" alt="" width={24} height={24} className="w-[24px] h-[24px] object-contain" />
                            <span className="text-white">Appleで続行する</span>
                        </button>
                    </div>
                    <p className="mt-[40px] text-center relative lg:mt-[60px] before:content-[''] before:absolute before:top-1/2 before:left-0 before:w-[calc((139/354)*100%)] before:h-[1px] before:bg-darkGray5 before:-translate-y-1/2 after:content-[''] after:absolute after:top-1/2 after:right-0 after:w-[calc((139/354)*100%)] after:h-[1px] after:bg-darkGray5 after:-translate-y-1/2 lg:before:left-[-40px] lg:after:right-[-40px]">または</p>
                    <div className="mt-[40px] lg:mt-[60px]">
                        <div>
                            <input type="text" placeholder="メールアドレスを入力" className="w-full px-[14px] py-[16px] rounded-[4px] border border-darkGray5" />
                            <p className="mt-[8px] font-light">例） gio@blastout.com</p>
                        </div>
                        <div className="mt-[24px]">
                            <button type="button" className="w-full bg-accent border border-accent p-[15px] rounded-[6px] text-white transition-all duration-300 ease hover:bg-white hover:text-accent">
                                次へ
                            </button>
                        </div>
                    </div>
                    <div className="flex flex-col items-center gap-y-[24px] mt-[40px] lg:gap-y-[20px]">
                        <a href="" className="text-accent underline transition-opacity duration-300 ease hover:opacity-70">
                            パスワードを忘れた方はこちら
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
