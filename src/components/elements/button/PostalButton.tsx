type Props = React.ButtonHTMLAttributes<HTMLButtonElement>;

export const PostalButton = ({ ...props }: Props) => {
    return (
        <button type="button" className="px-[10px] py-[4px] border border-accent rounded-md text-accent font-semibold transition-all duration-300 ease hover:opacity-70 lg:px-[14px] lg:py-[6px]" {...props}>
            住所を自動入力
        </button>
    );
};
