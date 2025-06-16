import { getUser } from "@/features/entries/user/api";
import { ReservationUserInfo } from "@/features/entries/user/types";
import { ResultComponent } from "@/features/reservation/roomSelection/result/components/ResultComponent";
import { AuthRedirectLogin } from "@/utils/AuthRedirectLogin";
import { buildQueryString } from "@/utils/buildQueryString";
import { cookies } from "next/headers";

export default async function ReservationResultPage() {
    const cookieStore = await cookies();
    const userId = cookieStore.get("userID")?.value;
    const usersQueryParams = {
        fields: ["id", "firstName", "lastName", "firstNameKana", "lastNameKana", "prefectureName", "city", "streetAddress", "building", "email", "phoneNumber"],
    };
    const usersQueryString = buildQueryString(usersQueryParams);
    if (!userId) return;
    const user: ReservationUserInfo = await getUser(userId, usersQueryString);
    console.log("userの中身：", user);

    return (
        <>
            <AuthRedirectLogin />
            <ResultComponent currentUser={user} />
        </>
    );
}
