import { AuthLayout } from "@/components/layouts";
import { LoginForm } from "@/features/login/components/LoginForm";

export default function LoginPage() {
    return (
        <AuthLayout>
            <div className="mx-auto max-w-[calc(354px+40px)] lg:max-w-[calc(426px+40px)]">
                <LoginForm></LoginForm>
            </div>
        </AuthLayout>
    );
}
