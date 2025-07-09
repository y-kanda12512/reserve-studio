import { AuthLayout } from "@/components/layouts";
import { SignupForm } from "@/features/signup/components/SignupForm";
import { redirectIfLogin } from "@/utils/redirectIfLogin";

export default async function SignupPage() {
    await redirectIfLogin("/mypage/profile");

    return (
        <AuthLayout>
            <div className="mx-auto max-w-[calc(354px+40px)] lg:max-w-[calc(426px+40px)]">
                <SignupForm />
            </div>
        </AuthLayout>
    );
}
