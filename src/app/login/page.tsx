import { AuthLayout } from "@/components/layouts/AuthLayout";
import { LoginForm } from "@/features/login/components/LoginForm";

export default function LoginPage() {
    return (
        <AuthLayout>
            <LoginForm></LoginForm>
        </AuthLayout>
    );
}
