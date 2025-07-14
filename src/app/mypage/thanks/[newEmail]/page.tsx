import Link from "next/link";

type MailThanksPageProps = {
    params: { newEmail: string };
};

export default async function MailThanksPage({ params }: MailThanksPageProps) {
    const email = decodeURIComponent(params.newEmail);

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
