"use client";

import { AuthLayout } from "@/components/layouts";
import { SignupForm } from "@/features/signup/components/SignupForm";

export default function SignupPage() {
    return (
        <AuthLayout>
            <div className="mx-auto max-w-[calc(354px+40px)] lg:max-w-[calc(426px+40px)]">
                <SignupForm></SignupForm>
            </div>
        </AuthLayout>
    );
}
