import Image from "next/image";

type GoogleAuthButtonProps = {
    onClick: React.MouseEventHandler<HTMLButtonElement>;
};

export const GoogleAuthButton = ({ onClick }: GoogleAuthButtonProps) => {
    return (
        <button onClick={onClick} className="flex items-center justify-center gap-x-[15px] p-[11px] border border-darkGray5 rounded-[10px] transition-opacity duration-300 hover:opacity-70 text-[20px] font-medium">
            <Image src="/loginSignup/googleIcon.png" alt="Googleアイコン" width={24} height={24} className="w-[24px] h-[24px] object-contain" />
            <span className="text text-[20px] font-[Roboto] text-black/[0.54]">Googleで続行する</span>
        </button>
    );
};
