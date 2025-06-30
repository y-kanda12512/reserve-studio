import { getPrefectures } from "@/features/entries/prefecture/api";
import { Prefecture } from "@/features/entries/prefecture/types";
import { getUser } from "@/features/entries/user/api";
import { UserBasicInfo } from "@/features/entries/user/types";
import { ProfileForm } from "@/features/mypage/profile/components/ProfileForm";
import { buildQueryString } from "@/utils/buildQueryString";
import { cookies } from "next/headers";

export default async function MypageProfilePage() {
    const cookieStore = await cookies();
    const userId = cookieStore.get("userId")?.value;
    const usersQueryParams = {
        fields: ["id", "firstName", "lastName", "firstNameKana", "lastNameKana", "gender", "dateOfBirth", "postalCode", "prefectureCode", "city", "streetAddress", "building", "email", "phoneNumber", "isTwoFactorEnabled", "isNotificationEnabled"],
    };
    const usersQueryString = buildQueryString(usersQueryParams);
    if (!userId) return;
    const userInfo: UserBasicInfo = await getUser(userId, usersQueryString);

    const prefecturesQueryParams = {
        fields: ["code", "name"],
    };
    const prefecturesQueryString = buildQueryString(prefecturesQueryParams);
    const prefectures: Prefecture[] = await getPrefectures(prefecturesQueryString);
    return <ProfileForm userInfo={userInfo} prefectures={prefectures} />;
}
