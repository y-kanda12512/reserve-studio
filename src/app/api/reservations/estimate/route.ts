import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    const authHeader = req.headers.get("authorization") || "";
    const body = await req.json();

    const res = await fetch(`${process.env.API_URL}/reservations/estimate`, {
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
