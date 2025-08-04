"use client";

import { useMemo } from "react";
import { usePathname } from "next/navigation";
import { MypageHeadLabels } from "../types/MypageHeadLabels";

type Props = {
    mypageHeadLabels: MypageHeadLabels;
};

export const MypageHeadTitleComponent = ({ mypageHeadLabels }: Props) => {
    const pathname = usePathname();

    const title = useMemo(() => {
        const keys = Object.keys(mypageHeadLabels);
        const hit = keys.find((key) => pathname.includes(key));

        return hit ? mypageHeadLabels[hit as keyof MypageHeadLabels] : "";
    }, [pathname, mypageHeadLabels]);

    if (!title) return null;

    return <span>{title}</span>;
};
