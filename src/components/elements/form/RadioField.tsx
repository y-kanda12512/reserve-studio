type Props = React.InputHTMLAttributes<HTMLInputElement> & {
    label: string;
};

export const RadioField = ({ label, ...inputProps }: Props) => {
    return (
        <label className="flex items-center gap-x-3 text-sm cursor-pointer">
            <input type="radio" className="w-[20px] h-[20px]" {...inputProps} />
            <span>{label}</span>
        </label>
    );
};
