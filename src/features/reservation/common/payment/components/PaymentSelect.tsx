import { NewCreditCardForm } from "./NewCreditCardForm";
import { PaymentRadioOption } from "./PaymentRadioOption";
import { PaymentMethod } from "@/constants/paymentMethod";

type Props = {
    paymentMethod: string;
    setPaymentMethod: React.Dispatch<React.SetStateAction<string>>;
    setCardComplete: React.Dispatch<React.SetStateAction<boolean>>;
};

export const PaymentSelect: React.FC<Props> = ({ paymentMethod, setPaymentMethod, setCardComplete }) => {
    return (
        <div className="py-6 border-b border-lightGray4">
            <h2 className="text-[18px] font-semibold">お支払い方法の選択</h2>
            <div className="mt-[14px] lg:mt-6">
                <div className="flex flex-col gap-y-6">
                    <PaymentRadioOption id={PaymentMethod.RegisteredCreditDebitCard} value={PaymentMethod.RegisteredCreditDebitCard} label="登録済みのクレジットカード / デビットカード" selectedValue={paymentMethod} onChange={setPaymentMethod} />
                    <PaymentRadioOption id={PaymentMethod.NewCreditCard} value={PaymentMethod.NewCreditCard} label="新しいクレジットカード" selectedValue={paymentMethod} onChange={setPaymentMethod} />
                    {paymentMethod === PaymentMethod.NewCreditCard && <NewCreditCardForm setCardComplete={setCardComplete} paymentMethod={paymentMethod} />}
                    <PaymentRadioOption id={PaymentMethod.LocalPayment} value={PaymentMethod.LocalPayment} label="現地決済" selectedValue={paymentMethod} onChange={setPaymentMethod} />
                </div>
            </div>
        </div>
    );
};
