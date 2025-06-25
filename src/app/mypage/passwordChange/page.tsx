import { PasswordChangeForm } from "@/features/mypage/profile/components/PasswordChangeForm";
import { cookies } from "next/headers";

export default async function MailChangePage() {
    const cookieStore = await cookies();
    const userId = cookieStore.get("userId")?.value;
    if (!userId) return;

    return (
        <div className="text-darkGray1 text-sm">
            <PasswordChangeForm />
        </div>
    );
};
