import { Address } from "../features/signup/types/address";

export const fetchAddressByPostalcode = async (postalcode: string): Promise<Address | null> => {
    try {
        const res = await fetch(`https://zipcloud.ibsnet.co.jp/api/search?zipcode=${postalcode}`);
        if (!res.ok) throw new Error(res.statusText);

        const json = (await res.json()) as {
            status: number;
            message: string | null;
            results: Array<{
                address1: string;
                address2: string;
                address3: string;
                prefcode: string;
            }> | null;
        };

        if (json.status !== 200 || !json.results?.length) {
            throw new Error(json.message || "該当する住所が見つかりませんでした");
        }

        const { address1, address2, address3, prefcode } = json.results[0];
        return {
            prefecture: address1,
            city: address2,
            town: address3,
            prefcode,
        };
    } catch (e) {
        console.error("郵便番号検索エラー:", e);
        return null;
    }
};
