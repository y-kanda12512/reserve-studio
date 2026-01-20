import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest, { params }: { params: Promise<{ roomId: string }> }) {
    const { roomId } = await params;
    const queryStr = req.nextUrl.search;

    const res = await fetch(`${process.env.API_URL}/rooms/${roomId}/reservations${queryStr}`);

    if (!res.ok) {
        return NextResponse.json({ error: "Internal error" }, { status: res.status });
    }

    return NextResponse.json(await res.json());
}

export async function POST(req: NextRequest, { params }: { params: Promise<{ roomId: string }> }) {
    const { roomId } = await params;
    const authHeader = req.headers.get("authorization") || "";
    const body = await req.json();

    const res = await fetch(`${process.env.API_URL}/rooms/${roomId}/reservations`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: authHeader,
        },
        body: JSON.stringify(body),
    });

    if (!res.ok) {
        return NextResponse.json({ error: "Internal error" }, { status: res.status });
    }

    return NextResponse.json(await res.json());
}
