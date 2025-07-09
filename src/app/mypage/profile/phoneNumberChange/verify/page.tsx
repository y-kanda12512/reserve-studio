import { getUser } from "@/features/entries/user/api";
import { UserBasicInfo } from "@/features/entries/user/types";
import { PhoneNumberChangeVerifyForm } from "@/features/mypage/profile/components/PhoneNumberChangeVerifyForm";
import { buildQueryString } from "@/utils/buildQueryString";
import { cookies } from "next/headers";

export default async function PhoneNumberChangeVerifyPage({ searchParams }: { searchParams: Promise<{ verificationId: string; phoneNumber: string }> }) {
    const { verificationId, phoneNumber } = await searchParams;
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
            <PhoneNumberChangeVerifyForm userInfo={userInfo} verificationId={verificationId} phoneNumber={phoneNumber} />
        </div>
    );
}
