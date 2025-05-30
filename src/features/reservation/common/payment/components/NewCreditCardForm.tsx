import React, { Dispatch, SetStateAction, useEffect, useRef, useState } from "react";
import { CardNumberElement, CardExpiryElement, CardCvcElement } from "@stripe/react-stripe-js";
import type { StripeCardNumberElementChangeEvent, StripeCardExpiryElementChangeEvent, StripeCardCvcElementChangeEvent } from "@stripe/stripe-js";

type Props = {
    paymentMethod: string;
    setCardComplete: Dispatch<SetStateAction<boolean>>;
};

export const NewCreditCardForm: React.FC<Props> = ({ setCardComplete, paymentMethod }) => {
    const [error, setError] = useState<string | null>(null);
    const completionRef = useRef({
        numberComplete: false,
        expiryComplete: false,
        cvcComplete: false,
    });

    useEffect(() => {
        completionRef.current = {
            numberComplete: false,
            expiryComplete: false,
            cvcComplete: false,
        };
        setCardComplete(false);
    }, [paymentMethod]);

    const handleChange = (field: "numberComplete" | "expiryComplete" | "cvcComplete") => (e: StripeCardNumberElementChangeEvent | StripeCardExpiryElementChangeEvent | StripeCardCvcElementChangeEvent) => {
        completionRef.current[field] = e.complete;

        const allComplete = completionRef.current.numberComplete && completionRef.current.expiryComplete && completionRef.current.cvcComplete && !e.error;

        setCardComplete(allComplete);
        setError(e.error?.message ?? null);
    };

    const elementOptions = {
        style: {
            base: {
                fontSize: "16px",
                color: "black",
                "::placeholder": { color: "lightGray2" },
            },
            invalid: {
                color: "text-red-600",
            },
        },
    };

    const wrapperClass = "stripe-input border border-darkGray5 rounded p-2";

    return (
        <div className="flex flex-col gap-4">
            {/* カード番号 */}
            <label className="block">
                <span className="text-sm font-semibold">カード番号</span>
                <div className={wrapperClass}>
                    <CardNumberElement options={{ placeholder: "1234 1234 1234 1234", ...elementOptions }} onChange={handleChange("numberComplete")} />
                </div>
            </label>

            {/* 有効期限 */}
            <label className="block">
                <span className="text-sm font-semibold">有効期限</span>
                <div className={wrapperClass}>
                    <CardExpiryElement options={{ placeholder: "MM / YY", ...elementOptions }} onChange={handleChange("expiryComplete")} />
                </div>
            </label>

            {/* CVC */}
            <label className="block">
                <span className="text-sm font-semibold">CVC</span>
                <div className={wrapperClass}>
                    <CardCvcElement options={{ placeholder: "CVC", ...elementOptions }} onChange={handleChange("cvcComplete")} />
                </div>
            </label>

            {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
        </div>
    );
};
