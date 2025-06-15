type Props = React.InputHTMLAttributes<HTMLInputElement> & {
    className?: string;
    error?: string | undefined;
};

export const InputFieldLarge = ({ error, className, ...inputProps }: Props) => {
    return (
        <>
            <input className={`w-full px-[14px] py-[16px] rounded border border-darkGray5 ${className ? className : ""}`} {...inputProps} />
            {error && <p className="text-textAttention text-xs mt-1">{error}</p>}
        </>
    );
};
