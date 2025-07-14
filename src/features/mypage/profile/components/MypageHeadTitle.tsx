"use client";

import { useMemo } from "react";
import { usePathname } from "next/navigation";
import { MypageHeadTitles } from "../types/MypageHeadTitles";

type Props = {
    mypageHeadTitles: MypageHeadTitles;
};

export const MypageHeadTitleComponent = ({ mypageHeadTitles }: Props) => {
    const pathname = usePathname();

    const title = useMemo(() => {
        const keys = Object.keys(mypageHeadTitles);
        const hit = keys.find((key) => pathname.includes(key));

        return hit ? mypageHeadTitles[hit as keyof MypageHeadTitles] : "";
    }, [pathname, mypageHeadTitles]);

    if (!title) return null;

    return <span>{title}</span>;
};
