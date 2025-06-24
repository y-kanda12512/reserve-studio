import { ChangeSuccessComponent } from "@/features/mypage/profile/components/ChangeSuccessComponent";

export default async function MailChangeSuccessPage() {
    console.log('server MailChangeSuccessPage');
    return (
        <ChangeSuccessComponent label="メールアドレス"/>
    );
};
