import { getUserFullName } from "@/features/entries/user/api";
import { MypageHeadTitleComponent } from "@/features/mypage/profile/components/MypageHeadTitleComponent";
import { MypageHeadLabels } from "@/features/mypage/profile/types/mypageHeadLabels";

const mypageHeadLabels: MypageHeadLabels = { reservation: "予約情報", profile: "会員情報", withdrawal: "退会処理" };

export const MypageHeader = async ({ userId }: { userId: string }) => {
    const user = await getUserFullName(userId);

    return (
        <h1 className="text-lg font-semibold text-center lg:text-2xl">
            <span>
                {user?.lastName}
                {user?.firstName}
            </span>
            <span>
                さんの
                <MypageHeadTitleComponent mypageHeadLabels={mypageHeadLabels} />
            </span>
        </h1>
    );
};
