"use client";

import { ReactNode, useEffect, useState } from "react";

type Props = {
    isOpen: boolean;
    onClose: () => void;
    children: ReactNode;
};

export const DismissibleModal = ({ isOpen, onClose, children }: Props) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setIsVisible(true);
            return;
        }
        const timer = setTimeout(() => setIsVisible(false), 300);
        return () => clearTimeout(timer);
    }, [isOpen]);

    if (!isOpen && !isVisible) return null;

    return (
        <div className={`fixed inset-0 z-[200] flex items-center justify-center transition-opacity duration-300 ease-in-out ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`} aria-modal role="dialog">
            <div className="absolute inset-0 bg-black/60" onClick={onClose} />

            <div className="relative w-[90%] max-w-lg rounded-lg bg-white p-6 shadow-xl">{children}</div>
        </div>
    );
};
