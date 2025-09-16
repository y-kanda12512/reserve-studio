import { adminAuth } from "@/libs/firebase/firebaseAdmin";
import { FirebaseAuthError } from "firebase-admin/auth";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
    const { email } = (await req.json()) as { email?: string };
    if (!email) {
        return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    try {
        await adminAuth.getUserByEmail(email);
        return NextResponse.json({ exists: true });
    } catch (e: unknown) {
        if (e instanceof FirebaseAuthError && e.code === "auth/user-not-found") {
            return NextResponse.json({ exists: false });
        }
        console.error("Admin SDK error:", e);
        return NextResponse.json({ error: "Internal Error" }, { status: 500 });
    }
}
