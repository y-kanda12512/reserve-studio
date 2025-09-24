"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { getAuth, onAuthStateChanged, User } from "firebase/auth";
import Image from "next/image";
import Link from "next/link";
import { app } from "@/libs/firebase/firebaseConfig";
import { usePathname, useRouter } from "next/navigation";
import { logoutUser } from "@/utils/logoutUser";
import { toast } from "react-toastify";
import clsx from "clsx";

export const Header = () => {
    const auth = getAuth(app);
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    const [isOpen, setIsOpen] = useState(false);
    const drawerRef = useRef<HTMLDivElement | null>(null);
    const router = useRouter();
    const pathname = usePathname();
    const isSignupInformation = pathname.includes("information");

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setCurrentUser(user ?? null);
        });
        return unsubscribe;
    }, [auth]);

    const handleLogout = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();

        try {
            await logoutUser(auth, router);
            toast.success("ログアウトしました。");
        } catch {
            toast.error("ログアウトに失敗しました:");
        }
    };

    const openMenu = useCallback(() => {
        setIsOpen(true);
    }, []);

    const closeMenu = useCallback(() => {
        setIsOpen(false);
    }, []);

    useEffect(() => {
        const body = document.body;
        if (isOpen) {
            body.classList.add("no-scroll");
        } else {
            body.classList.remove("no-scroll");
        }
        return () => {
            body.classList.remove("no-scroll");
        };
    }, [isOpen]);

    const onDrawerClick = (e: React.MouseEvent<HTMLDivElement>) => {
        const target = e.target as HTMLElement;
        if (target.closest("a, button")) {
            closeMenu();
        }
    };

    return (
        <>
            <header className="w-full fixed left-0 top-0 bg-[rgba(0,0,0,0.85)] z-[101]">
                <div className="flex justify-between items-center py-[9px] px-[24px] lg:px-[14px]">
                    <Link href="/" className="text-white transition-opacity duration-300 ease hover:opacity-70">
                        <Image src="/common/blastOut.png" alt="Blast Out" width={105} height={32} className="rounded-lg shadow-lg w-[105px] h-[32px] object-contain lg:w-[125px] lg:h-[38px]" />
                    </Link>
                    <nav className="hidden lg:block">
                        {currentUser ? (
                            <ul className={`flex gap-x-[24px] ${isSignupInformation ? "hidden" : ""}`}>
                                {/* <li>
                                    <Link href="/help" className="text-white transition-colors duration-300 ease hover:text-lightGray1">
                                        ヘルプ
                                    </Link>
                                </li> */}
                                {/* <li>
                                    <Link href="/history" className="text-white transition-colors duration-300 ease hover:text-lightGray1">
                                        閲覧履歴
                                    </Link>
                                </li> */}
                                <li>
                                    <Link href="/mypage/reservations" className="text-white transition-colors duration-300 ease hover:text-lightGray1">
                                        予約確認
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/mypage/profile" className="text-white transition-colors duration-300 ease hover:text-lightGray1">
                                        マイページ
                                    </Link>
                                </li>
                                <li>
                                    <button onClick={handleLogout} className="text-white transition-colors duration-300 ease hover:text-lightGray1">
                                        ログアウト
                                    </button>
                                </li>
                            </ul>
                        ) : (
                            <ul className="flex gap-x-[24px]">
                                {/* <li>
                                    <Link href="/help" className="text-white transition-colors duration-300 ease hover:text-lightGray1">
                                        ヘルプ
                                    </Link>
                                </li> */}
                                <li>
                                    <Link href="/login" className="text-white transition-colors duration-300 ease hover:text-lightGray1">
                                        ログイン
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/signup" className="text-white transition-colors duration-300 ease hover:text-lightGray1">
                                        新規登録
                                    </Link>
                                </li>
                            </ul>
                        )}
                    </nav>
                    <button className="lg:hidden" onClick={openMenu}>
                        <Image className="w-6 h-4" width={24} height={16} src="/common/drawerOpenIcon.png" alt="ドロワーアイコン" />
                    </button>
                </div>
            </header>

            <div className={clsx("w-full h-full fixed top-0 right-0 bg-black bg-opacity-40 z-[101] transition-all duration-300 ease", isOpen ? "visible opacity-100 block" : "invisible opacity-0 pointer-events-none")} onClick={closeMenu} />

            <div id="drawer" ref={drawerRef} className={clsx("w-full h-full max-w-[378px] fixed top-0 right-0 bg-black z-[102] transform transition-transform duration-300 ease", isOpen ? "translate-x-0" : "translate-x-full")} onClick={onDrawerClick}>
                <div className="flex justify-between items-center pt-[40px] pr-[29px] pb-[24px] pl-[14px]">
                    <Link href="/">
                        <Image className="object-contain w-[194px] h-[58px]" width={194} height={58} src="/common/blastOut.png" alt="BlastOut" />
                    </Link>
                    <button onClick={closeMenu}>
                        <Image className="w-4 h-4" width={16} height={16} src="/common/drawerCloseIcon.png" alt="バツ印アイコン" />
                    </button>
                </div>
                <div>
                    {currentUser ? (
                        <>
                            <ul className={`flex flex-col gap-y-6 py-6 px-[14px] border-t border-t-lightGray4 ${isSignupInformation ? "hidden" : ""}`}>
                                <li>
                                    <Link href="/mypage/profile" className="text-[18px] text-white pr-5">
                                        マイページ
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/mypage/reservations" className="text-[18px] text-white pr-5">
                                        予約確認
                                    </Link>
                                </li>
                                {/* <li>
                                    <Link href="/history" className="text-[18px] text-white pr-5">
                                        閲覧履歴
                                    </Link>
                                </li> */}
                            </ul>
                            <ul className={`flex flex-col gap-y-6 py-6 px-[14px] border-t border-t-lightGray4"  ${isSignupInformation ? "hidden" : ""}`}>
                                {/* <li>
                                    <Link href="/help" className="text-[18px] text-white pr-5">
                                        ヘルプ
                                    </Link>
                                </li> */}
                                <li>
                                    <button onClick={handleLogout} className="text-[18px] text-white pr-5">
                                        ログアウト
                                    </button>
                                </li>
                            </ul>
                        </>
                    ) : (
                        <ul className="flex flex-col gap-y-6 py-6 px-[14px] border-t border-t-lightGray4">
                            <li>
                                <Link href="/login" className="text-[18px] text-white pr-5">
                                    ログイン
                                </Link>
                            </li>
                            <li>
                                <Link href="/signup" className="text-[18px] text-white pr-5">
                                    新規登録
                                </Link>
                            </li>
                        </ul>
                    )}
                </div>
            </div>
        </>
    );
};
