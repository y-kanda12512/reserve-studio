"use client";

import { CurrentUserInfoProvider } from "@/contexts/CurrentUserInfoContext";
import { MypageSideMenu } from "@/features/mypage/components/MypageSideMenu";
import { useAuthStatus } from "@/hooks/useAuthStatus";

export default function MypageLayout({ children }: { children: React.ReactNode }) {
    useAuthStatus();

    return (
        <>
            {/* パンくず設置箇所 */}
            <CurrentUserInfoProvider>
                <div className="flex flex-col lg:flex-row justify-between items-start gap-y-8 mt-6 lg:gap-x-5">
                    <main className="w-full lg:w-[70%]">{children}</main>
                    <MypageSideMenu />
                </div>
            </CurrentUserInfoProvider>
        </>
    );
}
