"use client";

import { UserInformationForm } from "@/features/signup/components/UserInformationForm";
import { app } from "@/libs/FirebaseConfig";
import { getAuth, isSignInWithEmailLink, signInWithEmailLink } from "firebase/auth";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function SignupInformationPage() {
    return (
        <div className="py-[136px]">
            <div className="w-full mx-auto px-[24px] max-w-[calc(480px+40px)] lg:px-[20px] lg:max-w-[calc(840px+40px)]">
                <UserInformationForm></UserInformationForm>
            </div>
        </div>
    );
}
