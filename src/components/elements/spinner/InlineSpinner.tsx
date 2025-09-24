"use client";

type Props = {
    isLoading?: boolean;
    className?: string;
};

export const InlineSpinner = ({ isLoading = true, className }: Props) => {
    if (!isLoading) return null;

    return (
        <div className={`w-full flex items-center justify-center ${className ?? "py-4"}`}>
            <div className="w-8 h-8 border-4 border-lightGray2 border-t-accent rounded-full animate-spin lg:w-10 lg:h-10" />
        </div>
    );
};
