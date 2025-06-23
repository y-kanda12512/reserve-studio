import { ProfileConfirmComponent } from "@/features/mypage/profile/components/ProfileConfirmComponent";
import { cookies } from "next/headers";

export default async function ProfileConfirmPage() {
    const cookieStore = await cookies();
    const userId = cookieStore.get("userId")?.value;

    return <ProfileConfirmComponent userId={userId!} />;
}
