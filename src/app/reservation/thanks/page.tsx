import Link from "next/link";

export default function ReservationThanksPage() {
    return (
        <div className="max-w-[656px] py-60 mx-auto px-4">
            <p className="text-center mb-4">予約が完了しました</p>
            <Link href="/mypage/reservations" className="text-accent w-full text-center inline-block">
                マイページへ移動する
            </Link>
        </div>
    );
}
