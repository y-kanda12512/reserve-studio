import dayjs from "dayjs";
import "dayjs/locale/ja";
import "dayjs/locale/en";

export const getWeekday = (selectedDate: string): string => {
    return dayjs(selectedDate).locale("ja").format("dd");
};

export const getWeekdayEn = (selectedDate: string): string => {
    console.log(dayjs(selectedDate).locale("en").format("ddd").toLowerCase());

    return dayjs(selectedDate).locale("en").format("ddd").toLowerCase();
};

export const getYear = (selectedDate: string) => {
    return dayjs(selectedDate).format("YYYY");
};

export const getMonth = (selectedDate: string) => {
    return dayjs(selectedDate).format("MM");
};

export const getDay = (selectedDate: string) => {
    return dayjs(selectedDate).format("DD");
};

export const formatDateToShortTimeString = (reservationDateTime: string) => {
    return dayjs(reservationDateTime).format("HH:mm");
};
