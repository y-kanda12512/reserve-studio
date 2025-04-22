"use client";

import { AuthLayout } from "@/components/layouts/AuthLayout";
import { SignupForm } from "@/features/signup/components/SignupForm";

export default function SignupPage() {
    return (
        <AuthLayout>
            <SignupForm></SignupForm>
        </AuthLayout>
    );
}
