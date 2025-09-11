type PaymentRadioOptionProps = {
    id: string;
    value: string;
    label: string;
    selectedValue: string;
    onChange: (value: string) => void;
};

export const PaymentRadioOption = ({ id, value, label, selectedValue, onChange }: PaymentRadioOptionProps) => {
    return (
        <label className="flex items-center gap-x-3 cursor-pointer">
            <input className="w-[20px] h-[20px] m-0" type="radio" name="your-payment" id={id} value={value} checked={selectedValue === value} onChange={(e) => onChange(e.target.value)} />
            <span>{label}</span>
        </label>
    );
};
