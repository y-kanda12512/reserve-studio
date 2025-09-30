export const PaymentDetail = () => {
    return (
        <ul className="list-disc list-none mt-6">
            <li className="text-[14px] font-light leading-[1.5]">※オンラインカード決済は、予約成立と同時に決済処理が行われます。予約成立日がカード利用日となります。</li>
            <li className="text-[14px] font-light leading-[1.5]">※オンラインカード決済で「領収書」が必要な場合は、予約完了後にマイページの「領収書データ表示」サービスのご利用が可能です。ご利用に際しては、必ず事前にこちらをご確認ください。 また、領収書データは人数・部屋数・泊数ごとに分割して表示できます。</li>
            {/* <li className="text-[14px] font-light leading-[1.5]">※「クーポン利用後のお支払金額が0円」の場合は、自動的にクーポン利用額が100円分減算され、100円の決済が発生いたします。この場合、減算されたクーポン利用額の100円分は返却されません。</li> */}
            {/* <li className="text-[14px] font-light leading-[1.5]">※オンラインカード決済をご利用いただく場合、安心してご利用いただくため、提携事業者が提供する不正注文検知サービスを利用します。ご利用者の個人情報、注文情報およびご利用の端末情報を提携事業者に必要な範囲内で提供いたします。</li> */}
            <li className="text-[14px] font-light leading-[1.5]">※クレジットカードでのお支払いはStripeを利用いたします。</li>
        </ul>
    );
};
