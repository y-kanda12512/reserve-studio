export type Props = React.InputHTMLAttributes<HTMLInputElement> & {
    label: string;
};

export const RadioField = ({ label, ...inputProps }: Props) => {
    return (
        <label className="flex items-center gap-x-3 font-sm">
            <input className="w-[20px] h-[20px]" {...inputProps} />
            <span>{label}</span>
        </label>
    );
};
