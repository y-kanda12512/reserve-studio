import { AuthLayout } from "@/components/layouts";
import { PasswordResetForm } from "@/features/passwordReset/components/PasswordResetForm";

export default function PasswordResetPage() {
    return (
        <AuthLayout>
            <div className="mx-auto max-w-[calc(354px+40px)] lg:max-w-[calc(426px+40px)]">
                <PasswordResetForm />
            </div>
        </AuthLayout>
    );
}
