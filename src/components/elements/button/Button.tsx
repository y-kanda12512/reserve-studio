import clsx from "clsx";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    /** ボタンの色・意図 */
    intent?: "confirm" | "default";
    isDisabled?: boolean;
    isAuthPage?: boolean;
    isLoading?: boolean;
};

export const Button = ({ type = "button", intent = "default", isDisabled = false, isAuthPage = false, isLoading = false, className, onClick, children, ...props }: ButtonProps) => {
    const baseClass = "submit-btn w-full rounded-[6px] text-white border font-semibold tracking-[1.2px] transition-all duration-300 ease hover:bg-white";
    const intentClass = intent === "confirm" ? "border-confirmButton bg-confirmButton hover:text-confirmButton" : "hover:text-accent bg-accent border-accent";
    const paddingClass = isAuthPage ? "p-[14px]" : "p-[17px]";

    return (
        <button type={type} className={clsx(baseClass, paddingClass, intentClass, isDisabled && "inactive", className)} onClick={onClick} disabled={isDisabled || isLoading} {...props}>
            {children}
        </button>
    );
};
