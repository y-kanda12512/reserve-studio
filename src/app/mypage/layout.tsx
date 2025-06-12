"use client";

import { CurrentUserInfoProvider, useCurrentUserInfo } from "@/contexts/CurrentUserInfoContext";
import { MypageSideMenu } from "@/features/mypage/components/MypageSideMenu";
import { useAuthStatus } from "@/hooks/useAuthStatus";

export default function MypageLayout({ children }: { children: React.ReactNode }) {
    useAuthStatus();

    return (
        <CurrentUserInfoProvider>
            <MypageContentBody>{children}</MypageContentBody>
        </CurrentUserInfoProvider>
    );
}

function MypageContentBody({ children }: { children: React.ReactNode }) {
    const { currentUserInfo } = useCurrentUserInfo();

    if (!currentUserInfo) {
        return <p>ユーザーデータ取得中...</p>;
    }

    return (
        <>
            {/* パンくず設置箇所 */}
            <div className="flex flex-col lg:flex-row justify-between items-start gap-y-8 mt-6 lg:gap-x-8">
                <div className="w-full lg:w-[calc(800/1200*100%)]">
                    <h1 className="text-lg font-semibold text-center lg:text-2xl">
                        <span>
                            {currentUserInfo?.lastName}
                            {currentUserInfo?.firstName}
                        </span>
                        <span>さんの予約情報</span>
                    </h1>
                    <div className="mt-6">{children}</div>
                </div>
                <MypageSideMenu />
            </div>
        </>
    );
}
