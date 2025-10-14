"use client";

import Image from "next/image";
import { Button } from "@/components/elements/button";
import { useRouter } from "next/navigation";

export const ReservationThanksComponent = () => {
    const router = useRouter();

    return (
        <div className="mt-14 max-w-[552px] mx-auto flex flex-col gap-y-10 lg:mt-40">
            <div className="max-w-20 mx-auto">
                <Image src="/reservation/checkCircle.png" alt="チェックマーク" width={80} height={80} className="w-14 h-14 object-cover lg:w-full lg:h-full" />
            </div>
            <div>
                <p className="text-base text-center font-bold lg:text-2xl">
                    ご予約ありがとうございます。
                    <br />
                    予約手続きが完了しました。
                </p>
                <p className="mt-2 text-xs font-bold text-center lg:mt-4 lg:text-base">ご登録のメールアドレス宛に、予約内容の確認メールをお送りしました。</p>
            </div>
            <Button onClick={() => router.push("/mypage/reservations")}>マイページへ戻る</Button>
        </div>
    );
};
