"use client";

import Link from "next/link";

export default function NotFoundPage() {
    return (
        <main className="min-h-screen">
            <div className="max-w-[656px] py-60 mx-auto px-4">
                <div className="flex flex-col items-center space-y-4 mb-10">
                    <p className="font-bold text-lg">ページが見つかりません</p>
                    <p className="text-sm text-center">
                        指定されたページ（URL）が見つかりません。
                        <br className="lg:hidden" />
                        下にあるリンクからページをご覧ください。
                    </p>
                </div>
                <Link href="/mypage/profile" className="text-accent w-full text-center inline-block">
                    マイページへ戻る
                </Link>
            </div>
        </main>
    );
}
