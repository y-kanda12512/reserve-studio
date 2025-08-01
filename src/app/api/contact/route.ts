import { NextResponse } from "next/server";

export async function POST(req: Request) {
    const authHeader = req.headers.get("authorization") || "";
    const body = await req.json();

    const response = await fetch(`${process.env.API_URL}/contact`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: authHeader,
        },
        body: JSON.stringify(body),
    });

    if (!response.ok) {
        const text = await response.text();
        console.error("External API error:", response.status, text);
        return NextResponse.json({ error: "お問い合わせに失敗しました。", detail: text }, { status: response.status });
    };

    return NextResponse.json(await response.json());
};
