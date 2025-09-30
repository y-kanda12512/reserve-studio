import { NextRequest, NextResponse } from "next/server";
import { adminAuth } from "@/libs/firebase/firebaseAdmin";

export const runtime = "nodejs";

export async function DELETE(req: NextRequest) {
    try {
        const { uid } = await req.json();
        await adminAuth.deleteUser(uid);

        return NextResponse.json({ deleted: true, uid }, { status: 200 });
    } catch {
        return NextResponse.json({ error: "Internal Error" }, { status: 500 });
    }
}
