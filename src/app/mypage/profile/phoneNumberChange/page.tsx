import { getUser } from "@/features/entries/user/api";
import { UserBasicInfo } from "@/features/entries/user/types";
import { PhoneNumberChangeForm } from "@/features/mypage/profile/components/PhoneNumberChangeForm";
import { buildQueryString } from "@/utils/buildQueryString";
import { cookies } from "next/headers";

export default async function PhoneNumberChangePage() {
    const cookieStore = await cookies();
    const userId = cookieStore.get("userId")?.value;
    if (!userId) return;
    const usersQueryParams = {
        fields: ["id", "phoneNumber"],
    };
    const usersQueryString = buildQueryString(usersQueryParams);
    const userInfo: UserBasicInfo = await getUser(userId, usersQueryString);

    return (
        <div className="text-darkGray1 text-sm">
            <PhoneNumberChangeForm userInfo={userInfo} />
        </div>
    );
}
