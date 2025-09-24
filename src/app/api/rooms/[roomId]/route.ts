import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest, { params }: { params: Promise<{ roomId: string }> }) {
    const { roomId } = await params;
    const queryStr = req.nextUrl.search;

    const res = await fetch(`${process.env.API_URL}/rooms/${roomId}${queryStr}`);

    if (!res.ok) {
        return NextResponse.json({ error: "Internal error" }, { status: res.status });
    }

    return NextResponse.json(await res.json());
}
