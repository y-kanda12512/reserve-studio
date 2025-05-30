import { Dispatch, SetStateAction } from "react";
import { NewCreditCardForm } from "./NewCreditCardForm";
import { PaymentRadioOption } from "./PaymentRadioOption";

type Props = {
    paymentMethod: string;
    setPaymentMethod: Dispatch<SetStateAction<string>>;
    selectedYear: number;
    handleYearChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
    newCreditCardNumber: string;
    setNewCreditCardNumber: Dispatch<SetStateAction<string>>;
    newCreditCardExpiryMonth: number;
    setNewCreditCardExpiryMonth: Dispatch<SetStateAction<number>>;
    newCreditCardExpiryUserName: string;
    setNewCreditCardExpiryUserName: Dispatch<SetStateAction<string>>;
    newCreditCardCvcCode: string;
    setNewCreditCardCvcCode: Dispatch<SetStateAction<string>>;
};

export const PaymentSelect = ({ paymentMethod, setPaymentMethod, selectedYear, handleYearChange, newCreditCardNumber, setNewCreditCardNumber, newCreditCardExpiryMonth, setNewCreditCardExpiryMonth, newCreditCardExpiryUserName, setNewCreditCardExpiryUserName, newCreditCardCvcCode, setNewCreditCardCvcCode }: Props) => {
    return (
        <div className="py-6 border-b border-lightGray4">
            <h2 className="text-[18px] font-semibold">お支払い方法の選択</h2>
            <div className="mt-[14px] lg:mt-6">
                <div className="flex flex-col gap-y-6">
                    <PaymentRadioOption id="registered" value="registered" label="登録済みのクレジットカード / デビットカード" selectedValue={paymentMethod} onChange={setPaymentMethod} />
                    <PaymentRadioOption id="new" value="new" label="新しいクレジットカード" selectedValue={paymentMethod} onChange={setPaymentMethod} />
                    {paymentMethod === "new" && (
                        <NewCreditCardForm
                            selectedYear={selectedYear}
                            handleYearChange={handleYearChange}
                            newCreditCardNumber={newCreditCardNumber}
                            setNewCreditCardNumber={setNewCreditCardNumber}
                            newCreditCardExpiryMonth={newCreditCardExpiryMonth}
                            setNewCreditCardExpiryMonth={setNewCreditCardExpiryMonth}
                            newCreditCardExpiryUserName={newCreditCardExpiryUserName}
                            setNewCreditCardExpiryUserName={setNewCreditCardExpiryUserName}
                            newCreditCardCvcCode={newCreditCardCvcCode}
                            setNewCreditCardCvcCode={setNewCreditCardCvcCode}
                        />
                    )}
                    <PaymentRadioOption id="onsite" value="onsite" label="現地決済" selectedValue={paymentMethod} onChange={setPaymentMethod} />
                </div>
            </div>
        </div>
    );
};
