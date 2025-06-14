"use client";

import Link from "next/link";

export default function ErrorPage() {
    return (
        <body>
            <main className="min-h-screen">
                <div className="max-w-[656px] py-60 mx-auto px-4">
                    <div className="flex flex-col items-center space-y-4 mb-10">
                        <p className="font-bold text-lg">問題が発生しました</p>
                        <p className="text-sm text-center">
                            一時的にアクセスができない状態です。
                            <br className="lg:hidden" />
                            時間を置いて再度お試しください。
                        </p>
                    </div>
                    <Link href="/" className="text-accent w-full text-center inline-block">
                        トップページへ戻る
                    </Link>
                </div>
            </main>
        </body>
    );
}
