import Image from "next/image";
import { ReactNode } from "react";

type AuthLayoutProps = {
    children: ReactNode;
};

export const AuthLayout = ({ children }: AuthLayoutProps) => {
    return (
        <div className="py-[136px]">
            <div className="w-full mx-auto px-[20px] max-w-[calc(354px+40px)] lg:max-w-[calc(426px+40px)]">
                <h1>
                    <Image src="/loginSignup/blastOutLogoBlack.png" alt="BlastOut" width={239} height={72} className="w-[239px] h-[72px] object-contain lg:w-[426px] lg:h-[128px] mx-auto" />
                    {children}
                </h1>
            </div>
        </div>
    );
};
