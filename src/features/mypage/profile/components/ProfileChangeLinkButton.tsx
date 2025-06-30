type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {};

export const ProfileChangeLinkButton = ({ disabled, ...props }: Props) => {
    return (
        <button
            type="button"
            disabled={disabled}
            className={`shrink-0 px-[10px] py-[4px] border rounded-md font-semibold transition-all duration-300 ease lg:px-[14px] lg:py-[6px]
                ${disabled
                    ? 'border-gray-300 text-gray-400 bg-gray-100 cursor-not-allowed'
                    : 'border-profileChange text-accent hover:opacity-70'}
            `}
            {...props}
        >
            変更
        </button>
    );
};
