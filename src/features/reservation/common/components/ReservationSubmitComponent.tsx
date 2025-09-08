export const ReservationSubmitComponent = ({ children }: { children: React.ReactNode }) => {
    return (
        <div className="sticky bottom-0 left-0 w-full bg-white z-[100]">
            <div className="max-w-[800px] flex flex-col items-start justify-between gap-y-5 py-6 mx-auto border-accent lg:flex-row lg:items-center lg:gap-y-0 lg:gap-x-5 lg:py-10">{children}</div>
        </div>
    );
};
