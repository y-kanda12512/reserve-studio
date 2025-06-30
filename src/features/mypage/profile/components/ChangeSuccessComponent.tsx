"use client";

import Link from "next/link";

export const ChangeSuccessComponent = ({ label }: { label: string }) => {

      return (
        <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
            <h1 className="text-lg font-semibold mb-4">
                {label}の更新が完了しました。
            </h1>
            <Link href="/mypage/profile">
                <span className="text-blue-600 hover:underline text-sm">
                    会員情報へ戻る
                </span>
            </Link>
        </div>
    );
};
