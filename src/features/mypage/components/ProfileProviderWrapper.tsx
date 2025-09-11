import { getUserBasicProfile } from "@/features/entries/user/api";
import { MypageProvider } from "@/features/mypage/contexts/MypageContext";

export const ProfileProviderWrapper = async ({ userId, children }: { userId: string; children: React.ReactNode }) => {
    const profileData = await getUserBasicProfile(userId);
    return <MypageProvider profileData={profileData}>{children}</MypageProvider>;
};
