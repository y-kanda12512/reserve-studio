type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {};

export const ProfileChangeLinkButton = ({ ...props }: Props) => {
    return (
        <button type="button" className="shrink-0 px-[10px] py-[4px] border border-profileChange rounded-md text-accent font-semibold transition-all duration-300 ease hover:opacity-70 lg:px-[14px] lg:py-[6px]" {...props}>
            変更
        </button>
    );
};
