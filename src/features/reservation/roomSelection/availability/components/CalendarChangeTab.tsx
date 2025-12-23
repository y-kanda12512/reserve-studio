import { ViewMode } from "../types/viewMode";

type Props = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "value"> & {
    text: string;
    viewMode: ViewMode;
    value: ViewMode;
};

export const CalendarChangeTab = ({ text, viewMode, value, onClick }: Props) => {
    return (
        <button value={value} onClick={onClick} className={`p-1 border w-[50%] lg:min-w-[120px] lg:w-auto ${viewMode === value ? "text-white bg-accent" : "text-inactiveCalendarTab"}`}>
            {text}
        </button>
    );
};
