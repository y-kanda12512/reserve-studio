import clsx from "clsx";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    /** ボタンの色・意図 */
    intent?: "confirm" | "cancel" | "default";
    isDisabled?: boolean;
    isAuthPage?: boolean;
    isLoading?: boolean;
};

export const Button = ({ type = "button", intent = "default", isDisabled = false, isAuthPage = false, isLoading = false, onClick, children, ...props }: ButtonProps) => {
    const baseClass = "submit-btn w-full rounded-[6px] border font-semibold tracking-[1.2px] transition-all duration-300 ease";
    const intentClass = intent === "confirm" ? "text-white bg-confirmButton border-confirmButton hover:text-confirmButton hover:bg-white" : intent === "cancel" ? "text-accent bg-white border-accent hover:text-white hover:bg-accent" : "text-white bg-accent border-accent hover:text-accent hover:bg-white";
    const paddingClass = isAuthPage ? "p-[14px]" : "p-[17px]";
    const inactiveClass = "bg-lightGray2 border-transparent text-white pointer-events-none";

    return (
        <button type={type} className={clsx(baseClass, paddingClass, intentClass, isDisabled && inactiveClass)} onClick={onClick} disabled={isDisabled || isLoading} {...props}>
            {children}
        </button>
    );
};
