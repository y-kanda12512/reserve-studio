/**
 * スタジオ機材の型定義
 */
export type StudioInstrument = {
    /** ID */
    id: number;
    /** 機材の名前 */
    name: string;
    /** ブランド名 */
    brand: string;
    /** 機材のカテゴリ */
    category: string;
    /** 一時間あたりの料金 */
    pricePerHour: number;
    /** 貸出可能数 */
    availableForLoan: number;
};
