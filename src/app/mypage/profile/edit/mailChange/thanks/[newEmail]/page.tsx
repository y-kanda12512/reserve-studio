import { Meta } from "@/utils/meta";
import { Metadata } from "next";
import Link from "next/link";

export const generateMetadata = async ({ params }: { params: Promise<{ newEmail: string }> }): Promise<Metadata> => {
    const { newEmail } = await params;

    return Meta({
        title: `メールアドレス変更 メール送信`,
        description: "メールアドレス変更 メール送信 | 音楽スタジオ専用予約サイト「ReserveStudio」楽器演奏やダンスなどの目的や全国各地さまざまな場所からあなたにピッタリなスタジオを見つけて予約することができます。",
        url: `/mypage/profile/edit/mailChange/thanks/${newEmail}`,
    });
};

export default async function MailThanksPage({ params }: { params: Promise<{ newEmail: string }> }) {
    const { newEmail } = await params;

    const email = decodeURIComponent(newEmail);

    return (
        <>
            <p className="text-center mt-[24px] text-[14px] font-semibold lg:mt-[48px] lg:text-[24px]">メールをご確認ください</p>
            <div className="mt-[14px] lg:mt-[24px]">
                <p className="text-center text-[14px] font-semibold lg:text-[24px]">{email}</p>
                <div className="mt-[24px] flex flex-col items-center text-center text-[14px] gap-y-[24px] lg:mt-[40px] lg:text-[16px] lg:gap-y-[40px]">
                    <p className="font-light">
                        本人確認のため、メール認証が必要です。
                        <br />
                        入力されたメールアドレスにメールを送信しましたのでご確認ください。
                    </p>
                    <p className="mt-4 text-center">
                        ※メールが届かない場合は
                        <Link href="/contact" target="_blank" className="text-accent hover:opacity-70">
                            こちら
                        </Link>
                        からお問い合わせください。
                    </p>
                </div>
            </div>
        </>
    );
}
