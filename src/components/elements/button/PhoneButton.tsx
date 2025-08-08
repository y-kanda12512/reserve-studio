import Link from "next/link";
import Image from "next/image";

type Props = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    phoneNumber: string;
};

export const PhoneButton = ({ phoneNumber, ...props }: Props) => {
    return (
        <Link className="w-full flex justify-center gap-x-2 p-[17px] rounded-[6px] border font-semibold tracking-[1.2px] transition-all border-darkGray9 duration-300 ease bg-darkGray6 hover:opacity-70 lg:gap-x-4" href={`tel:${phoneNumber}`} {...props}>
            <Image src="/reservation/phoneIcon.png" width={24} height={24} alt="電話アイコン" />
            電話する
        </Link>
    );
};
