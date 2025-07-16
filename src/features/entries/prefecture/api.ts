import { buildQueryString } from "@/utils/buildQueryString";
import { Prefecture } from "./types";

export const getPrefectures = async (): Promise<Prefecture[]> => {
    const queryString = buildQueryString({ fields: ["code", "name", "areaCode"] });
    const response = await fetch(`${process.env.API_URL}/prefectures?${queryString}`);

    if (!response.ok) {
        throw new Error(`Failed to get prefectures: ${response.status}`);
    }

    return response.json();
};
