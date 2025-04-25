export const setReservationUrlPath = (pathname: string) => {
    const segments = pathname.split("/").filter(Boolean);

    if (!segments.length) return;

    segments[segments.length - 1] = "availability";

    const newPath = "/" + segments.join("/");

    if (typeof window !== "undefined") {
        localStorage.setItem("reservationRoutePath", newPath);
    }
};

export const removeReservationUrlPath = (pathName: string) => {
    localStorage.removeItem("reservationRoutePath");
};
