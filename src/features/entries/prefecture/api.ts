import { buildQueryString } from "@/utils/buildQueryString";
import { Prefecture } from "./types";

export const getPrefectures = async (): Promise<Prefecture[]> => {
    const queryString = buildQueryString({ fields: ["code", "name", "areaCode"] });
    const res = await fetch(`${process.env.API_URL}/prefectures?${queryString}`);

    if (!res.ok) {
        throw new Error(`Failed to get prefectures: ${res.status}`);
    }

    return res.json();
};
