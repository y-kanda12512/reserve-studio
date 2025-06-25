export const getWeekday = (selectedDate: string): string => {
    const date = new Date(selectedDate);
    const daysOfWeek = ["日", "月", "火", "水", "木", "金", "土"];
    const dayOfWeek = daysOfWeek[date.getDay()];

    return dayOfWeek;
};

export const getWeekdayEn = (selectedDate: string): string => {
    const date = new Date(selectedDate);
    const daysOfWeek = ["sun", "mon", "thu", "wed", "tue", "fri", "sat"];
    const dayOfWeek = daysOfWeek[date.getDay()];

    return dayOfWeek;
};

export const getMonth = (selectedDate: string) => {
    const month = selectedDate.split("-")[1] || "";
    return month;
};

export const getDate = (selectedDate: string) => {
    const date = selectedDate.split("-")[2] || "";
    return date;
};

export const formatDateToShortTimeString = (reservationDateTime: string) => {
    return reservationDateTime.slice(11, 16);
};
