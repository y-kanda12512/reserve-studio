type Props = React.SelectHTMLAttributes<HTMLSelectElement> & {
    className?: string;
    selectClassName?: string;
    error?: string;
    children: React.ReactNode;
};

export const SelectField = ({ className, selectClassName, error, children, ...selectProps }: Props) => (
    <div className={`w-full relative before:content-[''] before:absolute before:top-1/2 before:right-[10px] before:-translate-y-1/2 before:w-[11px] before:h-[16px] before:bg-[url('/common/selectArrow.png')] before:bg-center before:bg-no-repeat before:bg-contain mini:before:right-[6px] mini:before:w-[8px] before:pointer-events-none mini:before:h-[12px] ${className ? className : ""}`}>
        <select className={`w-full py-2 pr-6 pl-2 rounded border border-darkGray5 bg-white appearance-none text-sm truncate cursor-pointer mini:text-xs ${selectClassName ? selectClassName : ""}`} {...selectProps}>
            {children}
        </select>
        {error && <p className="text-textAttention text-xs mt-1">{error}</p>}
    </div>
);
