import clsx from "clsx";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    position: "first" | "middle" | "last";
    isActive?: boolean;
    children: React.ReactNode;
};

export const TabButton = ({ position, isActive = false, children, ...buttonProps }: Props) => {
    const baseClass = `w-full p-3 text-sm border border-accent text-accent transition-colors duration-300 ease hover:bg-accent hover:text-white lg:text-base ${isActive ? "bg-accent text-white pointer-events-none" : ""}`;
    const firstClass = "rounded-l-[4px]";
    const middleClass = "rounded-none";
    const lastClass = "rounded-r-[4px]";

    return (
        <button type="button" className={clsx(baseClass, position === "first" && firstClass, position === "middle" && middleClass, position === "last" && lastClass)} {...buttonProps}>
            {children}
        </button>
    );
};
