"use client";

import { FullscreenSpinner } from "@/components/elements/spinner";
import { useStripe, useElements, PaymentElement } from "@stripe/react-stripe-js";
import { useState } from "react";
import { toast } from "react-toastify";

type Props = {
    onComplete: () => void;
    redirectPath: string;
};

export const CheckoutForm = ({ onComplete, redirectPath }: Props) => {
    const stripe = useStripe();
    const elements = useElements();
    const [isLoading, setIsLoading] = useState(false);

    const handlePay = async () => {
        if (!stripe || !elements) return;
        setIsLoading(true);

        const { error: submitError } = await elements.submit();
        if (submitError) {
            toast.error("入力内容に誤りがあります。ご確認ください。");
            setIsLoading(false);
            return;
        }

        const { error } = await stripe.confirmPayment({
            elements,
            redirect: "if_required",
            confirmParams: {
                return_url: `${process.env.NEXT_PUBLIC_BASE_URL}${redirectPath}`,
            },
        });

        setIsLoading(false);
        if (error) {
            toast.error("決済に失敗しました。時間をおいて再度お試しください。");
            return;
        }

        onComplete();
    };

    return (
        <>
            <div className="p-4 border-t">
                <PaymentElement
                    options={{
                        wallets: {
                            applePay: "auto",
                            googlePay: "auto",
                        },
                    }}
                />
                <button className="mt-4 w-full bg-accent text-white p-2 rounded disabled:opacity-50" disabled={isLoading} onClick={handlePay}>
                    支払う
                </button>
            </div>
            <FullscreenSpinner isLoading={isLoading} />
        </>
    );
};
