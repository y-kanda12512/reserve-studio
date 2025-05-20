import Link from "next/link";

export default function ReservationThanksPage() {
    return (
        <>
            <p>予約が完了しました。</p>
            <Link href="#" className="test-accent mt-6">
                マイページへ移動する
            </Link>
        </>
    );
}
