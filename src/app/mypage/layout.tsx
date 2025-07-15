import Breadcrumbs from "@/components/elements/breadcrumbs/Breadcrumbs";
import { getUser } from "@/features/entries/user/api";
import { MypageUserName } from "@/features/entries/user/types";
import { MypageSideMenu } from "@/features/mypage/components/MypageSideMenu";
import { MypageProvider } from "@/features/mypage/contexts/MypageContext";
import { MypageHeadTitleComponent } from "@/features/mypage/profile/components/MypageHeadTitleComponent";
import { MypageHeadLabels } from "@/features/mypage/profile/types/MypageHeadLabels";
import { buildQueryString } from "@/utils/buildQueryString";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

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

const mypageHeadLabels: MypageHeadLabels = {
    reservation: "予約情報",
    profile: "会員情報",
};

export default async function MypageLayout({ children }: { children: React.ReactNode }) {
    const cookieStore = await cookies();
    const userId = cookieStore.get("userId")?.value;
    if (!userId) redirect("/login");

    const usersQueryParams = {
        fields: ["firstName", "lastName"],
    };
    const usersQueryString = buildQueryString(usersQueryParams);
    const currentUserInfo: MypageUserName = await getUser(userId, usersQueryString);

    return (
        <>
            <Breadcrumbs breadcrumbMap={mypageBreadcrumbMap} />
            <div className="flex flex-col lg:flex-row justify-between items-start gap-y-8 mt-6 lg:gap-x-8">
                <div className="w-full lg:w-[calc(800/1200*100%)]">
                    <h1 className="text-lg font-semibold text-center lg:text-2xl">
                        <span>
                            {currentUserInfo?.lastName}
                            {currentUserInfo?.firstName}
                        </span>
                        <span>
                            さんの
                            <MypageHeadTitleComponent mypageHeadLabels={mypageHeadLabels} />
                        </span>
                    </h1>
                    <div className="mt-6">
                        <MypageProvider>{children}</MypageProvider>
                    </div>
                </div>
                <MypageSideMenu />
            </div>
        </>
    );
}
