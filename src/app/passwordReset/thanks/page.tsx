import { AuthLayout } from "@/components/layouts";
import { PasswordResetThanksComponent } from "@/features/passwordReset/components/PasswordResetThanksComponent";

export default function PasswordResetThanksPage() {
    return (
        <AuthLayout>
            <PasswordResetThanksComponent />
        </AuthLayout>
    );
}
