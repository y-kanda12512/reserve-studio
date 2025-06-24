import Link from "next/link";

type Props = {
    href: string;
};

export const ProfileChangeLinkButton = ({ href }: Props) => {
    return (
        <Link href={`${href}`} className="shrink-0 px-[10px] py-[4px] border border-profileChange rounded-md text-accent font-semibold transition-all duration-300 ease hover:opacity-70 lg:px-[14px] lg:py-[6px]">
            変更
        </Link>
    );
};
