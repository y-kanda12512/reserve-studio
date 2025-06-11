type Props = React.InputHTMLAttributes<HTMLInputElement> & {
    error?: string | undefined;
};

export const InputField = ({ error, ...inputProps }: Props) => {
    return (
        <>
            <input className="w-full border border-darkGray5 p-2 rounded" {...inputProps} />
            {error && <p className="text-textAttention text-xs mt-1">{error}</p>}
        </>
    );
};
