import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest, { params }: { params: Promise<{ userId: string }> }) {
    const { userId } = await params;
    const queryStr = req.nextUrl.search;

    const res = await fetch(`${process.env.API_URL}/users/${userId}${queryStr}`);

    if (!res.ok) {
        return NextResponse.json({ error: "Internal error" }, { status: res.status });
    }

    return NextResponse.json(await res.json());
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ userId: string }> }) {
    const { userId } = await params;
    const authHeader = req.headers.get("authorization") || "";
    const body = await req.json();

    const res = await fetch(`${process.env.API_URL}/users/${userId}`, {
        method: "PATCH",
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

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ userId: string }> }) {
    const { userId } = await params;
    const authHeader = req.headers.get("authorization") || "";

    const res = await fetch(`${process.env.API_URL}/users/${userId}`, {
        method: "DELETE",
        headers: {
            Authorization: authHeader,
        },
    });

    if (res.status === 409) {
        return NextResponse.json({ error: "user delete conflict" }, { status: res.status });
    } else if (!res.ok) {
        return NextResponse.json({ error: "Internal error" }, { status: res.status });
    }

    return NextResponse.json(await res.json());
}
