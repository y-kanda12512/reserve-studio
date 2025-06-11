type Props = {
    label: string;
    children: React.ReactNode;
};

export const SignupProfileRecord = ({ label, children }: Props) => {
    return (
        <>
            <div className="flex flex-col w-full lg:flex-row lg:border-b lg:border-t-lightGray4 lg:last:border-">
                <div className="text-[12px] font-semibold text-darkGray2 lg:grid lg:items-center lg:justify-items-start lg:w-[180px] lg:flex-shrink-0 lg:py-[24px] lg:px-[12px] lg:bg-darkGray6 lg:border-r lg:border-lightGray4">{label}</div>
                <div className="w-full text-[14px] leading-[1.5] mt-[8px] lg:mt-0 lg:py-[14px] lg:px-[14px] lg:pl-[24px]">{children}</div>
            </div>
        </>
    );
};
