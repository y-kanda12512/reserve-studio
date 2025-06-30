import { getUser } from "@/features/entries/user/api";
import { MypageUserName } from "@/features/entries/user/types";
import { MypageSideMenu } from "@/features/mypage/components/MypageSideMenu";
import { MypageProvider } from "@/features/mypage/contexts/MypageContext";
import { buildQueryString } from "@/utils/buildQueryString";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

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
            <div className="flex flex-col lg:flex-row justify-between items-start gap-y-8 mt-6 lg:gap-x-8">
                <div className="w-full lg:w-[calc(800/1200*100%)]">
                    <h1 className="text-lg font-semibold text-center lg:text-2xl">
                        <span>
                            {currentUserInfo?.lastName}
                            {currentUserInfo?.firstName}
                        </span>
                        <span>さんの予約情報</span>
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
