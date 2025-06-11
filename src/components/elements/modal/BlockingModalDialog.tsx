"use client";

import { ReactNode, useEffect, useState } from "react";

type Props = {
    children: ReactNode;
};

export const BlockingModalDialog = ({ children }: Props) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    return (
        <div className={`fixed inset-0 z-[200] flex items-center justify-center transition-opacity duration-300 ease-in-out ${isVisible ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`} aria-modal={true} role="dialog">
            <div className="absolute inset-0 bg-black/60" />

            <div className="relative w-[90%] max-w-lg rounded-lg bg-white p-6 shadow-xl">{children}</div>
        </div>
    );
};
