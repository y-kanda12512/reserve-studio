import { z } from "zod";
import { SignupUserFormData } from "./signupUserFormData";

export type SignupUserData = Omit<SignupUserFormData, "password">;

export const signupUserDataSchema = z.object({
    id: z.string().regex(/^[A-Za-z0-9]{28}$/, "無効な UID です（28 桁の英数字）"),
    email: z.string().email(),
    lastName: z
        .string()
        .regex(/^[a-zA-Zぁ-んァ-ヴ一-龥]*$/, "漢字、半角英字、ひらがな、全角カタカナで入力してください。")
        .min(1, "姓を入力してください。")
        .max(30, "姓は30字以内で入力してください。"),
    firstName: z
        .string()
        .regex(/^[a-zA-Zぁ-んァ-ヴ一-龥]*$/, "漢字、半角英字、ひらがな、全角カタカナで入力してください。")
        .min(1, "名を入力してください。")
        .max(30, "名は30字以内で入力してください。"),
    lastNameKana: z
        .string()
        .regex(/^[ァ-ヴー]*$/, "全角カタカナで入力してください。")
        .min(1, "姓(カナ)を入力してください。")
        .max(30, "姓(カナ)は30字以内で入力してください。"),
    firstNameKana: z
        .string()
        .regex(/^[ァ-ヴー]*$/, "全角カタカナで入力してください。")
        .min(1, "名(カナ)を入力してください。")
        .max(30, "名(カナ)は30字以内で入力してください。"),
    dateOfBirth: z
        .string()
        .refine((val) => /^\d{4}-\d{2}-\d{2}$/.test(val), {
            message: "年・月・日をすべて選択してください。",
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
    gender: z.enum(["1", "2", "3"], {
        errorMap: () => ({ message: "性別を選択してください" }),
    }),
    postalCode: z.string().regex(/^[0-9]{7}$/, "郵便番号はハイフンなしの7桁数字で入力してください"),
    prefectureCode: z.string().regex(/^[0-9]{1,2}$/, "都道府県を選択してください"),
    city: z.string().min(1, "市区町村郡を入力してください。").max(20, "市区町村郡は20字以内で入力してください。"),
    streetAddress: z.string().min(1, "番地を入力してください。").max(20, "番地は20字以内で入力してください。"),
    building: z.string().max(40, "建物名は40字以内で入力してください。").nullable().or(z.undefined()),
    phoneNumber: z.string().regex(/^0\d{9,10}$/, "市外局番を含む10〜11桁の数字で入力してください"),
});

export type SignupUserDataFromSchema = z.infer<typeof signupUserDataSchema>;
