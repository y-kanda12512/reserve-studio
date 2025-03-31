import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function SignupThanksPage() {
    const router = useRouter();
    const [email, setEmail] = useState<string | null>(null);

    let storedEmail = window.localStorage.getItem("emailForSignIn");

    useEffect(() => {
        if (!storedEmail) {
            router.push("/signup");
        } else {
            setEmail(storedEmail);
        }
    }, [router]);

    if (!email) return null;

    return (
        <div className="py-[136px]">
            <div className="mx-auto w-full max-w-[709px] px-[20px]">
                <h1>
                    <Image src="/loginSignup/blastOutLogoBlack.png" alt="BlastOut" width={239} height={72} className="w-[239px] h-[72px] object-contain lg:w-[426px] lg:h-[128px] mx-auto" />
                </h1>
                <p className="text-center mt-[24px] text-[14px] font-semibold lg:mt-[48px] lg:text-[24px]">メールをご確認ください</p>
                <div className="mt-[14px] lg:mt-[24px]">
                    <p className="text-center text-[14px] font-semibold lg:text-[24px]">{storedEmail}</p>
                    <div className="mt-[24px] flex flex-col items-center text-center text-[14px] gap-y-[24px] lg:mt-[40px] lg:text-[16px] lg:gap-y-[40px]">
                        <p className="font-light">
                            本人確認のため、メール認証が必要です。
                            <br />
                            送信されたメール内の「アカウント登録ボタン」から次のステップへお進みください。
                        </p>
                        <p className="font-light">
                            ※メールが届かない場合は
                            <a className="inline-block text-accent" href="">
                                サポートページ
                            </a>
                            をご確認ください。
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
