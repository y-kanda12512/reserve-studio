import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    const authHeader = req.headers.get("authorization") || "";
    const body = await req.json();

    const res = await fetch(`${process.env.API_URL}/users`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: authHeader,
        },
        body: JSON.stringify(body),
    });

    if (res.status === 409) {
        return NextResponse.json({ error: "このユーザーは既に登録されています" }, { status: 409 });
    }

    if (res.status === 500) {
        const text = await res.text();

        if (text.includes("duplicate key")) {
            return NextResponse.json({ error: "このユーザーは既に登録されています" }, { status: 409 });
        }
        console.error("External API 500:", text);
        return NextResponse.json({ error: "ユーザー登録に失敗しました", detail: text }, { status: 500 });
    }

    if (!res.ok) {
        const text = await res.text();
        console.error("External API error:", res.status, text);
        return NextResponse.json({ error: "ユーザー登録に失敗しました", detail: text }, { status: res.status });
    }

    return NextResponse.json(await res.json());
}
