type Props = {
    label: string;
    children: React.ReactNode;
};

export const ProfileInfoRow = ({ label, children }: Props) => {
    return (
        <div className="flex w-full min-h-[62px] border-b border-b-lightGray4 last:border-b-0">
            <div className="grid items-center w-[120px] flex-shrink-0 p-[14px] text-xs font-semibold bg-lightGray3 mini:p-[10px] mini:w-[100px] lg:w-[190px]">{label}</div>
            <div className="grid items-center w-full pt-[11.5px] pr-[14px] pb-[11.5px] pl-[14px] text-sm leading-[1.5]">{children}</div>
        </div>
    );
};
