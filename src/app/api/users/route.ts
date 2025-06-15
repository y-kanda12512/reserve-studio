import { NextResponse } from "next/server";

export async function POST(req: Request) {
    const authHeader = req.headers.get("authorization") || "";
    const body = await req.json();

    const response = await fetch(`${process.env.API_URL}/users`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: authHeader,
        },
        body: JSON.stringify(body),
    });

    if (response.status === 409) {
        return NextResponse.json({ error: "このユーザーは既に登録されています" }, { status: 409 });
    }

    if (response.status === 500) {
        const text = await response.text();

        if (text.includes("duplicate key")) {
            return NextResponse.json({ error: "このユーザーは既に登録されています" }, { status: 409 });
        }
        console.error("External API 500:", text);
        return NextResponse.json({ error: "ユーザー登録に失敗しました", detail: text }, { status: 500 });
    }

    if (!response.ok) {
        const text = await response.text();
        console.error("External API error:", response.status, text);
        return NextResponse.json({ error: "ユーザー登録に失敗しました", detail: text }, { status: response.status });
    }

    return NextResponse.json(await response.json());
}
