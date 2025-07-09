import { AuthLayout } from "@/components/layouts";
import { LoginForm } from "@/features/login/components/LoginForm";
import { redirectIfLogin } from "@/utils/redirectIfLogin";

export default async function LoginPage() {
    await redirectIfLogin("/mypage/profile");

    return (
        <AuthLayout>
            <div className="mx-auto max-w-[calc(354px+40px)] lg:max-w-[calc(426px+40px)]">
                <LoginForm />
            </div>
        </AuthLayout>
    );
}
