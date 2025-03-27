"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Footer() {
    const pathname = usePathname();

    if (pathname.startsWith("/login") || pathname.startsWith("/signup")) {
        return null;
    }

    return (
        <>
            <footer id="footer" className="bg-black text-white">
                <div className="flex justify-around w-full max-w-[1240px] mx-auto px-6 py-10 lg:py-[60px] lg:px-5 lg:pb-[80px]">
                    <div>
                        <div>
                            <p className="font-semibold">ご利用ガイド</p>
                            <ul className="flex flex-col gap-1.5 mt-[14px] lg:flex-row lg:gap-3">
                                {["BlastOutについて", "BlastOutからのお知らせ", "お問い合わせ", "使い方ガイド", "利用規約", "プライバシーポリシー"].map((text, index) => (
                                    <li key={index} className="pr-3 lg:border-r lg:border-white last:pr-0 last:border-0">
                                        <a href="" className="text-[14px] font-light transition-opacity duration-300 hover:opacity-70">
                                            {text}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="flex flex-wrap gap-x-[24px] mt-10">
                            <div className="flex justify-between w-full">
                                <a href="/" className="block transition-opacity duration-300 hover:opacity-70">
                                    <Image src="/common/blastOut.png" alt="Blast Out" width={125} height={38} className="rounded-lg shadow-lg w-[125px] h-[38px] object-contain lg:w-[160px] lg:h-[40px]" />
                                </a>
                                {/* ロゴ下部の SNS アイコン（lg未満のみ表示） */}
                                <div className="flex items-center gap-[14px] lg:hidden">
                                    <a href="" className="transition-opacity duration-300 hover:opacity-70">
                                        <Image src="/common/x-icon.png" alt="X" width={24} height={24} className="w-6" />
                                    </a>
                                    <a href="" className="transition-opacity duration-300 hover:opacity-70">
                                        <Image src="/common/instagramIcon.png" alt="instagram" width={24} height={24} className="w-6" />
                                    </a>
                                </div>
                            </div>
                            <ul className="flex flex-wrap gap-x-3 mt-[14px]">
                                {["運営会社", "約款", "特定商取引法に基づく表示", "ヘルプ"].map((text, index) => (
                                    <li key={index}>
                                        <a href="" className="text-[14px] font-light transition-opacity duration-300 hover:opacity-70">
                                            {text}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <small className="block mt-4 text-[14px] font-light">&copy; GIO Technologies Inc.</small>
                    </div>

                    <div className="hidden lg:flex lg:gap-5">
                        <a href="" className="transition-opacity duration-300 hover:opacity-70">
                            <Image src="/common/x-icon.png" alt="X" width={32} height={32} className="w-8 h-8 object-contain" />
                        </a>
                        <a href="" className="transition-opacity duration-300 hover:opacity-70">
                            <Image src="/common/instagramIcon.png" alt="instagram" width={32} height={32} className="w-8 h-8 object-contain" />
                        </a>
                    </div>
                </div>
            </footer>
        </>
    );
}
