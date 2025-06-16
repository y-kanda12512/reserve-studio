import { getUser } from "@/features/entries/user/api";
import { MyPageUserName } from "@/features/entries/user/types";
import { MypageSideMenu } from "@/features/mypage/components/MypageSideMenu";
import { AuthRedirectLogin } from "@/utils/AuthRedirectLogin";
import { buildQueryString } from "@/utils/buildQueryString";
import { cookies } from "next/headers";

export default async function MypageLayout({ children }: { children: React.ReactNode }) {
    const cookieStore = await cookies();
    const userId = cookieStore.get("userID")?.value;
    const usersQueryParams = {
        fields: ["firstName", "lastName"],
    };
    const usersQueryString = buildQueryString(usersQueryParams);
    if (!userId) return;
    const currentUserInfo: MyPageUserName = await getUser(userId, usersQueryString);

    return (
        <>
            <AuthRedirectLogin />
            <div className="flex flex-col lg:flex-row justify-between items-start gap-y-8 mt-6 lg:gap-x-8">
                <div className="w-full lg:w-[calc(800/1200*100%)]">
                    <h1 className="text-lg font-semibold text-center lg:text-2xl">
                        <span>
                            {currentUserInfo?.firstName}
                            {currentUserInfo?.lastName}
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
