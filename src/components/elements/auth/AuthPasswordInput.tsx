import { Dispatch, SetStateAction } from "react";

type AuthPasswordInputProps = {
    setPassword: Dispatch<SetStateAction<string>>;
};

export const AuthPasswordInput = ({ setPassword }: AuthPasswordInputProps) => {
    return (
        <input
            type="password"
            placeholder="パスワードを入力"
            onChange={(e) => {
                setPassword(e.target.value);
            }}
            className="w-full px-[14px] py-[16px] rounded-[4px] border border-darkGray5"
        />
    );
};
