import Image from "next/image";

export default function SignupInformationPage() {
    return (
        <div className="py-[136px]">
            <div className="w-full mx-auto px-[24px] max-w-[calc(480px+40px)] lg:px-[20px] lg:max-w-[calc(840px+40px)]">
                <h1 className="text-center">
                    <Image src="/loginSignup/blastOutLogoBlack.png" alt="BlastOut" width={239} height={72} className="w-[239px] h-[72px] object-contain lg:w-[426px] lg:h-[128px] mx-auto" />
                </h1>
                <p className="mt-[24px] text-center text-[14px] font-semibold lg:mt-[48px] lg:text-[24px]">新規ユーザー登録</p>
                <p className="mt-[14px] text-center text-[14px] lg:mt-[8px]">必要事項を入力してください</p>
                <form action="" className="mt-[38px]">
                    <div className="flex flex-col gap-y-[14px] lg:gap-y-0">
                        <div className="flex flex-col w-full lg:flex-row">
                            <div className="text-[12px] font-semibold text-darkGray2 lg:grid lg:items-center lg:justify-items-start lg:w-[180px] lg:flex-shrink-0 lg:py-[24px] lg:px-[12px] lg:bg-darkGray6 lg:min-h-[84px] lg:border-t lg:border-t-lightGray4 lg:border-b lg:border-b-white">お名前</div>
                            <div className="w-full text-[14px] leading-[1.5] mt-[8px] lg:mt-0 lg:py-[14px] lg:px-[14px] lg:pl-[24px] lg:border-t lg:border-t-lightGray4 lg:border-r lg:border-b lg:border-lightGray4">
                                <div className="flex justify-between gap-x-[calc((14/354)*100%)] lg:flex-row lg:gap-4 lg:justify-start">
                                    <div className="w-[calc((170/354)*100%)] lg:w-auto">
                                        <div className="hidden lg:block w-[40px]">姓</div>
                                        <input type="text" className="w-full p-[7px_13px_6px] border border-darkGray5 rounded" defaultValue="田中" />
                                    </div>
                                    <div className="w-[calc((170/354)*100%)] lg:w-auto">
                                        <div className="hidden lg:block w-[40px]">名</div>
                                        <input type="text" className="w-full p-[7px_13px_6px] border border-darkGray5 rounded" defaultValue="太郎" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col w-full lg:flex-row">
                            <div className="text-[12px] font-semibold text-darkGray2 lg:grid lg:items-center lg:justify-items-start lg:w-[180px] lg:flex-shrink-0 lg:py-[24px] lg:px-[12px] lg:bg-darkGray6 lg:min-h-[84px] lg:border-b lg:border-b-white">フリガナ</div>
                            <div className="w-full text-[14px] leading-[1.5] mt-[8px] lg:mt-0 lg:py-[14px] lg:px-[14px] lg:pl-[24px] lg:border-r lg:border-b lg:border-lightGray4">
                                <div className="flex justify-between gap-4 lg:flex-row lg:gap-4 lg:justify-start">
                                    <div className="w-[calc((170/354)*100%)] lg:w-auto">
                                        <div className="hidden lg:block w-[40px]">セイ</div>
                                        <input type="text" className="w-full p-[7px_13px_6px] border border-darkGray5 rounded" defaultValue="タナカ" />
                                    </div>
                                    <div className="w-[calc((170/354)*100%)] lg:w-auto">
                                        <div className="hidden lg:block w-[40px]">メイ</div>
                                        <input type="text" className="w-full p-[7px_13px_6px] border border-darkGray5 rounded" defaultValue="タロウ" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col w-full lg:flex-row">
                            <div className="text-[12px] font-semibold text-darkGray2 lg:grid lg:items-center lg:justify-items-start lg:w-[180px] lg:flex-shrink-0 lg:py-[24px] lg:px-[12px] lg:bg-darkGray6 lg:min-h-[84px] lg:border-b lg:border-b-white">電話番号</div>
                            <div className="w-full text-[14px] leading-[1.5] mt-[8px] lg:grid lg:items-center lg:justify-items-start lg:mt-0 lg:py-[14px] lg:px-[14px] lg:pl-[24px] lg:border-r lg:border-b lg:border-lightGray4">
                                <input type="text" className="wide w-full border border-gray-300 p-2 rounded" placeholder="例） 0123456789" />
                            </div>
                        </div>
                        <div className="flex flex-col w-full lg:flex-row">
                            <div className="text-[12px] font-semibold text-darkGray2 lg:grid lg:items-center lg:justify-items-start lg:w-[180px] lg:flex-shrink-0 lg:py-[24px] lg:px-[12px] lg:bg-darkGray6 lg:min-h-[84px] lg:border-b lg:border-b-white">メールアドレス</div>
                            <div className="w-full text-[14px] leading-[1.5] mt-[8px] lg:grid lg:items-center lg:justify-items-start lg:mt-0 lg:py-[14px] lg:px-[14px] lg:pl-[24px] lg:border-r lg:border-b lg:border-lightGray4">blastout@gmail.com</div>
                        </div>
                        <div className="flex flex-col w-full lg:flex-row">
                            <div className="text-[12px] font-semibold text-darkGray2 lg:grid lg:items-center lg:justify-items-start lg:w-[180px] lg:flex-shrink-0 lg:py-[24px] lg:px-[12px] lg:bg-darkGray6 lg:min-h-[84px] lg:border-b lg:border-b-lightGray4">パスワード</div>
                            <div className="w-full text-[14px] leading-[1.5] mt-[8px] lg:grid lg:items-center lg:justify-items-start lg:mt-0 lg:py-[14px] lg:px-[14px] lg:pl-[24px] lg:border-r lg:border-b lg:border-lightGray4">
                                <div className="w-full">
                                    <input type="text" className="wide w-full border border-gray-300 p-2 rounded" placeholder="新しいパスワード" />
                                    <p className="mt-[8px] text-[11px] font-light text-darkGray7">半角の英字と数字を含む8文字以上の文字列</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <p className="mt-6 text-[14px] lg:text-[16px] lg:mt-10">
                        <a href="" className="text-accent transition-opacity duration-300 hover:opacity-70">
                            利用規約
                        </a>
                        と
                        <a href="" className="text-accent transition-opacity duration-300 hover:opacity-70">
                            プライバシーポリシー
                        </a>
                        をご確認の上、登録手続きを進めてください。
                    </p>
                    <div className="mx-auto mt-6 w-full lg:mt-[35px] lg:max-w-[300px]">
                        <input type="submit" className="submit-btn inactive pt-[18.5px] pr-[14px] pb-[18.5px] pl-[13px] bg-accent w-full h-full text-white text-[14px] font-semibold tracking-[1.2px] rounded-[6px] transition-all duration-300 ease border border-accent cursor-pointer hover:bg-white hover:text-accent" />
                    </div>
                </form>
            </div>
        </div>
    );
}
