import { getUser } from "@/features/entries/user/api";
import { UserBasicInfo } from "@/features/entries/user/types";
import { MailChangeForm } from "@/features/mypage/profile/components/MailChangeForm";
import { buildQueryString } from "@/utils/buildQueryString";
import { cookies } from "next/headers";

export default async function MailChangePage() {
    const cookieStore = await cookies();
    const userId = cookieStore.get("userId")?.value;
    if (!userId) return;
    const usersQueryParams = {
        fields: ["id", "email"],
    };
    const usersQueryString = buildQueryString(usersQueryParams);
    if (!userId) return;
    const userInfo: UserBasicInfo = await getUser(userId, usersQueryString);
    console.log(userInfo);
    return (
        <div className="text-darkGray1 text-sm">
            <MailChangeForm userInfo={userInfo}/>
        </div>
    );
};
