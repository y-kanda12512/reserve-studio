import Image from "next/image";

type AppleAuthButtonProps = {
    onClick: React.MouseEventHandler<HTMLButtonElement>;
};

export const AppleAuthButton = ({ onClick }: AppleAuthButtonProps) => {
    return (
        <button onClick={onClick} className="flex items-center justify-center gap-x-[15px] p-[11px] bg-black border border-black rounded-[10px] transition-opacity duration-300 hover:opacity-70 text-[20px] font-medium">
            <Image src="/loginSignup/appleIcon.png" alt="" width={24} height={24} className="w-[24px] h-[24px] object-contain" />
            <span className="text-white">Appleで続行する</span>
        </button>
    );
};
