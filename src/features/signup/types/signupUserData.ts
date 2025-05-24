import { z } from "zod";
import { SignupUserFormData } from "./signupUserFormData";

export type SignupUserData = Omit<SignupUserFormData, "password">;

export const signupUserDataSchema = z.object({
    id: z.string(),
    email: z.string().email(),
    firstName: z.string().nonempty("名を入力してください"),
    lastName: z.string().nonempty("姓を入力してください"),
    firstNameKana: z.string().regex(/^[ァ-ヶー]+$/, "メイを入力してください"),
    lastNameKana: z.string().regex(/^[ァ-ヶー]+$/, "セイを入力してください"),
    gender: z.enum(["1", "2", "3"], {
        errorMap: () => ({ message: "性別を選択してください" }),
    }),
    dateOfBirth: z
        .string()
        .refine((val) => /^\d{4}-\d{2}-\d{2}$/.test(val), {
            message: "生年月日は YYYY-MM-DD の形式で入力してください",
        })
        .refine(
            (val) => {
                const [, month, day] = val.split("-");
                return month !== "00" && day !== "00";
            },
            {
                message: "年、月、日全て選択してください",
            }
        ),
    phoneNumber: z.string().regex(/^\d{10,11}$/, "有効な電話番号を入力してください"),
    postalCode: z.string().regex(/^[0-9]{7}$/, "郵便番号はハイフンなしの7桁数字で入力してください"),
    prefectureCode: z.string().regex(/^[0-9]{1,2}$/, "有効な都道府県コードを入力してください"),
    city: z.string().nonempty("市区町村を入力してください"),
    streetAddress: z.string().nonempty("番地を入力してください"),
    building: z.string().optional(),
});

export type SignupUserDataFromSchema = z.infer<typeof signupUserDataSchema>;
