import { getUser } from "@/features/entries/user/api";
import { UserBasicInfo } from "@/features/entries/user/types";
import { TwoFactorPhoneNumberVerifyForm } from "@/features/mypage/profile/components/TwoFactorPhoneNumberChangeForm";
import { buildQueryString } from "@/utils/buildQueryString";
import { cookies } from "next/headers";

export default async function TwoFactorVerifyPage({
    searchParams,
}: {
    searchParams: { vid: string; phone: string };
}) {
    const vid = searchParams.vid;
    const phone = searchParams.phone;
    const cookieStore = await cookies();
    const userId = cookieStore.get("userId")?.value;
    if (!userId) return;
    const usersQueryParams = {
        fields: ["id"],
    };
    const usersQueryString = buildQueryString(usersQueryParams);
    const userInfo: UserBasicInfo = await getUser(userId, usersQueryString);

    return (
        <div>
            <TwoFactorPhoneNumberVerifyForm userInfo={userInfo} vid={vid} phoneRaw={phone} />
        </div>
    );
};
