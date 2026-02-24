"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export const Footer = () => {
    const pathname = usePathname();
    const guideLinks = [
        // { text: "ReserveStudioについて", href: "/" },
        // { text: "ReserveStudioからのお知らせ", href: "/" },
        { text: "お問い合わせ", href: "/contact" },
        // { text: "使い方ガイド", href: "/" },
        { text: "利用規約", href: "/terms" },
        { text: "プライバシーポリシー", href: "/privacy" },
    ];
    const businessLinks = [
        { text: "運営会社", href: "https://yugoro-portfolio.com/" },
        // { text: "約款", href: "/" },
        { text: "特定商取引法に基づく表示", href: "/tokushoho" },
        // { text: "ヘルプ", href: "/" },
    ];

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
                                {guideLinks.map(({ text, href }) => (
                                    <li key={text} className="pr-3 lg:border-r lg:border-white last:pr-0 last:border-0">
                                        <Link href={href} className="text-[14px] font-light transition-opacity duration-300 hover:opacity-70">
                                            {text}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="flex flex-wrap gap-x-[24px] mt-10">
                            <div className="flex justify-between w-full">
                                <Link href="/" className="block transition-opacity duration-300 hover:opacity-70">
                                    <Image src="/common/site-logo.png" alt="ReserveStudio" width={125} height={38} className="rounded-lg shadow-lg w-[125px] h-[38px] object-contain lg:w-[160px] lg:h-[40px]" />
                                </Link>
                                {/* <div className="flex items-center gap-[14px] lg:hidden">
                                    <Link href="" className="transition-opacity duration-300 hover:opacity-70">
                                        <Image src="/common/x-icon.png" alt="X" width={24} height={24} className="w-6" />
                                    </Link>
                                    <Link href="" className="transition-opacity duration-300 hover:opacity-70">
                                        <Image src="/common/instagramIcon.png" alt="instagram" width={24} height={24} className="w-6" />
                                    </Link>
                                </div> */}
                            </div>
                            <ul className="flex flex-wrap gap-x-3 mt-[14px]">
                                {businessLinks.map(({ text, href }) => (
                                    <li key={text}>
                                        <Link href={href} className="text-[14px] font-light transition-opacity duration-300 hover:opacity-70">
                                            {text}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <small className="block mt-4 text-[14px] font-light">&copy; ReserveStudio.</small>
                    </div>

                    {/* <div className="hidden lg:flex lg:gap-5">
                        <Link href="" className="transition-opacity duration-300 hover:opacity-70">
                            <Image src="/common/x-icon.png" alt="X" width={32} height={32} className="w-8 h-8 object-contain" />
                        </Link>
                        <Link href="" className="transition-opacity duration-300 hover:opacity-70">
                            <Image src="/common/instagramIcon.png" alt="instagram" width={32} height={32} className="w-8 h-8 object-contain" />
                        </Link>
                    </div> */}
                </div>
            </footer>
        </>
    );
};
