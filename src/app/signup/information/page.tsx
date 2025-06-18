import { AuthLayout } from "@/components/layouts";
import { getPrefectures } from "@/features/entries/prefecture/api";
import { Prefecture } from "@/features/entries/prefecture/types";
import { UserInformationForm } from "@/features/signup/components/UserInformationForm";
import { buildQueryString } from "@/utils/buildQueryString";

export default async function SignupInformationPage() {
    const prefecturesQueryParams = {
        fields: ["code", "name"],
    };
    const prefecturesQueryString = buildQueryString(prefecturesQueryParams);
    const prefectures: Prefecture[] = await getPrefectures(prefecturesQueryString);

    return (
        <AuthLayout>
            <div className="w-full mx-auto px-[24px] max-w-[calc(480px+40px)] lg:px-[20px] lg:max-w-[calc(840px+40px)]">
                <UserInformationForm prefectures={prefectures}></UserInformationForm>
            </div>
        </AuthLayout>
    );
}
