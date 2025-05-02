import queryString, { StringifiableRecord } from "query-string";

export const buildQueryString = (params: StringifiableRecord): string =>
    queryString.stringify(params, {
        arrayFormat: "comma",
    });
