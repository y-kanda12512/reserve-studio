import { Dispatch, SetStateAction } from "react";
import { PaymentRadioOption } from "./PaymentRadioOption";
import { PaymentMethod } from "@/constants/paymentMethod";

type Props = {
    paymentMethod: PaymentMethod;
    setPaymentMethod: Dispatch<SetStateAction<PaymentMethod>>;
};

export const PaymentSelect = ({ paymentMethod, setPaymentMethod }: Props) => {
    return (
        <div className="py-6 border-b border-lightGray4">
            <h2 className="text-[18px] font-semibold">お支払い方法の選択</h2>
            <div className="mt-[14px] lg:mt-6">
                <div className="flex flex-col gap-y-6">
                    <PaymentRadioOption
                        id={PaymentMethod.WebPayment}
                        value={PaymentMethod.WebPayment}
                        label="Web決済"
                        selectedValue={paymentMethod}
                        onChange={() => {
                            setPaymentMethod(PaymentMethod.WebPayment);
                        }}
                    />
                    <PaymentRadioOption
                        id={PaymentMethod.LocalPayment}
                        value={PaymentMethod.LocalPayment}
                        label="現地決済"
                        selectedValue={paymentMethod}
                        onChange={() => {
                            setPaymentMethod(PaymentMethod.LocalPayment);
                        }}
                    />
                </div>
            </div>
        </div>
    );
};
