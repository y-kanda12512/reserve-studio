import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest, context: { params: Promise<{ roomId: string }> }) {
    const { roomId } = await context.params;
    const queryStr = req.nextUrl.search;

    const res = await fetch(`${process.env.API_URL}/rooms/${roomId}/reservations${queryStr}`);

    console.log("予約レスポンス確認", res);

    if (!res.ok) {
        return new Response("external api error", { status: res.status });
    }

    return Response.json(await res.json());
}

export async function POST(req: Request, context: { params: Promise<{ roomId: string }> }) {
    const { roomId } = await context.params;
    const authHeader = req.headers.get("authorization") || "";
    const body = await req.json();

    try {
        const res = await fetch(`${process.env.API_URL}/rooms/${roomId}/reservations`, {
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
            return NextResponse.json({ error: "予約登録に失敗しました", detail: text }, { status: res.status });
        }

        const data = await res.json();
        return NextResponse.json(data, { status: 201 });
    } catch (err) {
        console.error("Network or unexpected error:", err);
        return NextResponse.json({ error: "サーバー側で予期せぬエラーが発生しました" }, { status: 500 });
    }
}
