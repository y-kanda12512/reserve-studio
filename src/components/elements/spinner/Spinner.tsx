"use client";

type Props = {
    isLoading: boolean;
};

export const Spinner = ({ isLoading }: Props) => {
    if (!isLoading) return null;
    return (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40">
            <div className="w-16 h-16 border-4 border-lightGray2 border-t-accent rounded-full animate-spin" />
        </div>
    );
};
