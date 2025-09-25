"use client";

import { Button } from "@/components/elements/button";
import { FullscreenSpinner } from "@/components/elements/spinner";
import { useAuthContext } from "@/contexts/AuthProvider";
import { deleteUser } from "@/features/entries/user/api";
import { getIdTokenByClient } from "@/utils/getIdTokenByClient";
import { logoutUser } from "@/utils/logoutUser";
import { getAuth } from "firebase/auth";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";
import { firebaseDeleteUser } from "@/libs/firebase/utils/deleteUser";

export const WithdrawalComponent = () => {
    const auth = getAuth();
    const { user } = useAuthContext();
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);

    const handleWithdrawal = async () => {
        const idToken = await getIdTokenByClient();
        if (!user?.uid || !idToken) return;

        setIsLoading(true);
        try {
            console.log("deleteUserユーザー削除処理開始");
            await deleteUser(user?.uid, idToken);
            console.log("firebaseDeleteUserユーザー削除処理開始");
            await firebaseDeleteUser(user?.uid);

            logoutUser(auth, router);
            toast.success("退会処理に成功しました。");
        } catch (e) {
            console.log(e);
            toast.error("退会処理に失敗しました。しばらく経ってから再度お試しください。");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <>
            <div className="mt-4 lg:mt-8">
                <p className="text-center mb-4 lg:mb-8">サービスを退会しますか？</p>
                <div className="flex flex-col justify-center mt-4 gap-y-4 lg:flex-row lg:gap-x-4 lg:mt-8">
                    <div className="w-full lg:max-w-[300px]">
                        <Button intent="cancel" onClick={() => router.push("/mypage/profile")}>
                            戻る
                        </Button>
                    </div>
                    <div className="w-full lg:max-w-[300px]">
                        <Button isDisabled={isLoading} onClick={handleWithdrawal}>
                            サービスを退会する
                        </Button>
                    </div>
                </div>
            </div>
            <FullscreenSpinner isLoading={isLoading} />
        </>
    );
};
