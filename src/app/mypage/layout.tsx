import { Breadcrumbs } from "@/components/elements/breadcrumbs/Breadcrumbs";
import { Spinner } from "@/components/elements/spinner/Spinner";
import { MypageHeader } from "@/features/mypage/components/MypageHeader";
import { MypageSideMenu } from "@/features/mypage/components/MypageSideMenu";
import { ProfileProviderWrapper } from "@/features/mypage/components/ProfileProviderWrapper";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Suspense } from "react";

const mypageBreadcrumbMap: Record<string, string> = {
    "/mypage": "マイページ",
    "/mypage/profile": "会員情報",
    "/mypage/profile/mailChange": "メールアドレス変更",
    "/mypage/profile/mailChange/thanks": "メール送信",
    "/mypage/profile/passwordChange": "パスワード変更",
    "/mypage/profile/phoneNumberChange": "電話番号変更",
    "/mypage/profile/phoneNumberChange/verify": "認証コード入力",
    "/mypage/profile/twoFactorSetting": "2段階認証",
    "/mypage/profile/twoFactorSetting/verify": "認証コード入力",
    "/mypage/profile/confirm": "更新確認",
    "/mypage/reservations": "予約の確認",
    "/mypage/reservations/detail": "予約詳細",
};

export default async function MypageLayout({ children }: { children: React.ReactNode }) {
    const cookieStore = await cookies();
    const userId = cookieStore.get("userId")?.value;
    if (!userId) redirect("/login");

    return (
        <>
            <Breadcrumbs breadcrumbMap={mypageBreadcrumbMap} />
            <div className="flex flex-col lg:flex-row justify-between items-start gap-y-8 mt-6 lg:gap-x-8">
                <div className="w-full lg:w-[calc(800/1200*100%)]">
                    <Suspense fallback={<div className="h-8" />}>
                        <MypageHeader userId={userId} />
                    </Suspense>
                    <Suspense fallback={<Spinner />}>
                        <ProfileProviderWrapper userId={userId}>{children}</ProfileProviderWrapper>
                    </Suspense>
                </div>
                <MypageSideMenu />
            </div>
        </>
    );
}
