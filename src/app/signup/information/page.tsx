import { AuthLayout } from "@/components/layouts";
import { getPrefectures } from "@/features/entries/prefecture/api";
import { Prefecture } from "@/features/entries/prefecture/types";
import { UserInformationForm } from "@/features/signup/components/UserInformationForm";
import { buildQueryString } from "@/utils/buildQueryString";
import { Meta } from "@/utils/Meta";
import { Metadata } from "next";

export const generateMetadata = async (): Promise<Metadata> =>
    Meta({
        title: "ユーザー情報登録",
        description: "ユーザー情報登録 | 音楽スタジオ専用予約サイト「BlastOut」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: "/signup/information",
    });

export default async function SignupInformationPage() {
    const prefecturesQueryParams = {
        fields: ["code", "name"],
    };
    const prefecturesQueryString = buildQueryString(prefecturesQueryParams);
    const prefectures: Prefecture[] = await getPrefectures(prefecturesQueryString);

    return (
        <AuthLayout>
            <div className="w-full mx-auto max-w-[calc(480px+40px)] lg:max-w-[calc(840px+40px)]">
                <UserInformationForm prefectures={prefectures}></UserInformationForm>
            </div>
        </AuthLayout>
    );
}
