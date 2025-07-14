"use client";

import { app } from "@/libs/firebase/firebaseConfig";
import { logoutUser } from "@/utils/logoutUser";
import { getAuth } from "firebase/auth";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

export const MypageSideMenu = () => {
    const auth = getAuth(app);
    const router = useRouter();

    const handleLogout = async (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();

        try {
            await logoutUser(auth, router);
            toast.success("ログアウトしました。");
        } catch (error) {
            console.error("ログアウトに失敗しました:", error);
            toast.error("ログアウトに失敗しました");
        }
    };

    return (
        <div className="w-full lg:w-[calc(320/1200*100%)]">
            <div className="pt-7 pr-3.5 pb-3.5 pl-3.5 border border-lightGray4 rounded-md">
                <h2 className="p-3.5 text-[18px] font-semibold">マイページ</h2>
                <ul>
                    <li className="border-t border-lightGray4">
                        <Link href="/mypage/reservations" className="block p-3.5 transition-opacity duration-300 ease hover:opacity-70">
                            予約情報
                        </Link>
                    </li>
                    {/* <li className="border-t border-lightGray4">
                        <a href="" className="block p-3.5 transition-opacity duration-300 ease hover:opacity-70">
                            お気に入り
                        </a>
                    </li> */}
                    <li className="border-t border-lightGray4">
                        <Link href="/mypage/profile" className="block p-3.5 transition-opacity duration-300 ease hover:opacity-70">
                            アカウント
                        </Link>
                    </li>
                    {/* <li className="border-t border-lightGray4">
                        <a href="" className="block p-3.5 transition-opacity duration-300 ease hover:opacity-70">
                            メッセージ<span className="inline-block ml-3 w-6 h-6 px-[7px] py-[5px] text-white bg-notification rounded-full text-[13px] font-bold leading-[14px]">2</span>
                        </a>
                    </li> */}
                    <li className="border-t border-lightGray4">
                        <button onClick={handleLogout} className="block p-3.5 transition-opacity duration-300 ease hover:opacity-70">
                            ログアウト
                        </button>
                    </li>
                </ul>
            </div>
        </div>
    );
};
