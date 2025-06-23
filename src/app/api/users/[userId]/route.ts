import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest, { params }: { params: Promise<{ userId: string }> }) {
    const { userId } = await params;
    const queryStr = req.nextUrl.search;

    const response = await fetch(`${process.env.API_URL}/users/${userId}${queryStr}`);

    console.log("userレスポンス確認", response);

    if (!response.ok) {
        return NextResponse.json({ error: "Internal error" }, { status: response.status });
    }

    return NextResponse.json(await response.json());
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ userId: string }> }) {
    const { userId } = await params;
    const authHeader = req.headers.get("authorization") || "";
    const body = await req.json();

    const response = await fetch(`${process.env.API_URL}/users/${userId}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: authHeader,
        },
        body: JSON.stringify(body),
    });

    if (!response.ok) {
        return NextResponse.json({ error: "Internal error" }, { status: response.status });
    }

    return NextResponse.json(await response.json());
}
