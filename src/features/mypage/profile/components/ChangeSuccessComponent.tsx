"use client";

import Link from "next/link";

export const ChangeSuccessComponent = ({ label }: { label: string }) => {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
            <h2 className="text-lg font-semibold mb-4">{label}の更新が完了しました。</h2>
            <Link href="/login">
                <span className="text-blue-600 hover:underline text-sm">ログインへ戻る</span>
            </Link>
        </div>
    );
};
