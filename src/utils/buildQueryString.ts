import queryString, { StringifiableRecord } from "query-string";
import snakecaseKeys from "snakecase-keys";

export const buildQueryString = (params: StringifiableRecord): string =>
    queryString.stringify(snakecaseKeys(params, { deep: true }), {
        arrayFormat: "comma",
    });
