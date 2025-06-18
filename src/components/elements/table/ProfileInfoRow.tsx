type Props = {
    label: string;
    children: React.ReactNode;
};

export const ProfileInfoRow = ({ label, children }: Props) => {
    return (
        <div className="flex flex-col w-full min-h-[62px] border border-lightGray4 lg:border-0 lg:border-b lg:flex-row lg:last:border-b-0">
            <div className="grid items-center w-full shrink-0 p-[14px] text-xs font-semibold bg-lightGray3 mini:p-[10px] lg:w-[190px]">{label}</div>
            <div className="grid items-center w-full p-3 text-sm leading-[1.5] lg:p-[14px]">{children}</div>
        </div>
    );
};
