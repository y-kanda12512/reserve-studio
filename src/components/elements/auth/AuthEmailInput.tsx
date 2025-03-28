import { Dispatch, SetStateAction } from "react";

type AuthEmailInputProps = {
    setEmail: Dispatch<SetStateAction<string>>;
};

export const AuthEmailInput = ({ setEmail }: AuthEmailInputProps) => {
    return (
        <input
            type="text"
            placeholder="メールアドレスを入力"
            onChange={(e) => {
                setEmail(e.target.value);
            }}
            className="w-full px-[14px] py-[16px] rounded-[4px] border border-darkGray5"
        />
    );
};
