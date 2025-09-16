import { NextResponse } from "next/server";

export async function POST(req: Request) {
    const authHeader = req.headers.get("authorization") || "";
    const body = await req.json();

    const res = await fetch(`${process.env.API_URL}/contact`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: authHeader,
        },
        body: JSON.stringify(body),
    });

    if (!res.ok) {
        const text = await res.text();
        console.error("External API error:", res.status, text);
        return NextResponse.json({ error: "お問い合わせに失敗しました。", detail: text }, { status: res.status });
    }

    return NextResponse.json(await res.json());
}
