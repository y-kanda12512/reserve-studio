"use client";

import { deleteSessionInfo } from "@/features/reservation/common/utils/reservationCookieUtils";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const allowedPathRegex = /^\/reservation\/[^/]+\/(availability|options|payment|result|thanks)/;

// 予約フォームのステップ管理をする
export default function CookieSessionProvider({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    useEffect(() => {
        if (!allowedPathRegex.test(pathname)) {
            deleteSessionInfo();
            localStorage.removeItem("reservationData");
        }
    }, [pathname]);

    return <>{children}</>;
}
