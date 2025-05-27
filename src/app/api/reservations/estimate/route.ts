import { NextResponse } from "next/server";

export async function POST(req: Request) {
    const authHeader = req.headers.get("authorization") || "";
    const body = await req.json();

    try {
        const res = await fetch(`${process.env.API_URL}/reservations/estimate`, {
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
            return NextResponse.json({ error: "見積もり情報送信に失敗しました", detail: text }, { status: res.status });
        }

        const data = await res.json();

        return NextResponse.json(data, { status: res.status });
    } catch (err) {
        console.error("Network or unexpected error:", err);
        return NextResponse.json({ error: "サーバー側で予期せぬエラーが発生しました" }, { status: 500 });
    }
}
