import { Breadcrumbs } from "@/components/elements/breadcrumbs/Breadcrumbs";
import { InlineSpinner } from "@/components/elements/spinner";
import { MypageHeader } from "@/features/mypage/components/MypageHeader";
import { MypageSideMenu } from "@/features/mypage/components/MypageSideMenu";
import { ProfileProviderWrapper } from "@/features/mypage/components/ProfileProviderWrapper";
import { AuthRedirectLogin } from "@/utils/AuthRedirectLogin";
import { cookies } from "next/headers";
import { Suspense } from "react";

const mypageBreadcrumbMap: Record<string, string> = {
    "/mypage": "マイページ",
    "/mypage/profile": "会員情報",
    "/mypage/profile/edit": "会員情報編集",
    "/mypage/profile/edit/mailChange": "メールアドレス変更",
    "/mypage/profile/edit/mailChange/thanks": "メール送信",
    "/mypage/profile/edit/passwordChange": "パスワード変更",
    "/mypage/profile/edit/phoneNumberChange": "電話番号変更",
    "/mypage/profile/edit/phoneNumberChange/verify": "認証コード入力",
    "/mypage/profile/edit/twoFactorSetting": "2段階認証",
    "/mypage/profile/edit/twoFactorSetting/verify": "認証コード入力",
    "/mypage/profile/edit/confirm": "更新確認",
    "/mypage/reservations": "予約の確認",
    "/mypage/reservations/detail": "予約詳細",
    "/mypage/withdrawal": "退会",
};

export default async function MypageLayout({ children }: { children: React.ReactNode }) {
    const cookieStore = await cookies();
    const userId = cookieStore.get("userId")?.value;

    if (!userId) {
        return (
            <>
                <AuthRedirectLogin />
            </>
        );
    }

    return (
        <>
            <AuthRedirectLogin />
            <Breadcrumbs breadcrumbMap={mypageBreadcrumbMap} />
            <div className="flex flex-col lg:flex-row justify-between items-start gap-y-8 mt-6 lg:gap-x-8">
                <div className="w-full lg:w-[calc(800/1200*100%)]">
                    <Suspense fallback={<div className="h-8" />}>
                        <MypageHeader userId={userId} />
                    </Suspense>
                    <Suspense fallback={<InlineSpinner />}>
                        <ProfileProviderWrapper userId={userId}>
                            <div className="mt-4 lg:mt-8">{children}</div>
                        </ProfileProviderWrapper>
                    </Suspense>
                </div>
                <MypageSideMenu />
            </div>
        </>
    );
}
