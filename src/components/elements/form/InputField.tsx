type Props = React.InputHTMLAttributes<HTMLInputElement> & {
    className?: string;
    error?: string | undefined;
};

export const InputField = ({ error, className, ...inputProps }: Props) => {
    return (
        <>
            <input className={`w-full border border-darkGray5 p-2 rounded ${className ? className : ""}`} {...inputProps} />
            {error && <p className="text-textAttention text-xs mt-1">{error}</p>}
        </>
    );
};
