"use client";

import { useStripe, useElements, PaymentElement } from "@stripe/react-stripe-js";
import { useState } from "react";
import { toast } from "react-toastify";

type Props = {
    onComplete: () => void;
    redirectPath: string;
};

export default function CheckoutForm({ onComplete, redirectPath }: Props) {
    const stripe = useStripe();
    const elements = useElements();
    const [loading, setLoading] = useState(false);

    const handlePay = async () => {
        if (!stripe || !elements) return;
        setLoading(true);

        const { error: submitError } = await elements.submit();
        if (submitError) {
            console.log("stripeError:", submitError.message);
            toast.error("入力内容に誤りがあります。\nご確認ください。");
            setLoading(false);
            return;
        }

        const { error } = await stripe.confirmPayment({
            elements,
            redirect: "if_required",
            confirmParams: {
                return_url: `${process.env.NEXT_PUBLIC_BASE_URL}${redirectPath}`,
            },
        });

        setLoading(false);
        if (error) {
            console.log("stripeError:", error.message);
            toast.error("決済に失敗しました。\n時間をおいて再度お試しください。");
            return;
        }

        onComplete();
    };

    return (
        <div className="p-4 border-t">
            <PaymentElement />
            <button className="mt-4 w-full bg-accent text-white p-2 rounded disabled:opacity-50" disabled={loading} onClick={handlePay}>
                {loading ? "支払い中…" : "支払う"}
            </button>
        </div>
    );
}
