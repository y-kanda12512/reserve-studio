import { NextResponse } from "next/server";

export async function POST(req: Request) {
    const authHeader = req.headers.get("authorization") || "";
    const body = await req.json();

    try {
        const externalRes = await fetch(`${process.env.API_URL}/users`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: authHeader,
            },
            body: JSON.stringify(body),
        });

        if (externalRes.status === 409) {
            return NextResponse.json({ error: "このユーザーは既に登録されています" }, { status: 409 });
        }

        if (externalRes.status === 500) {
            const text = await externalRes.text();

            if (text.includes("duplicate key")) {
                return NextResponse.json({ error: "このユーザーは既に登録されています" }, { status: 409 });
            }
            console.error("External API 500:", text);
            return NextResponse.json({ error: "ユーザー登録に失敗しました", detail: text }, { status: 500 });
        }

        if (!externalRes.ok) {
            const text = await externalRes.text();
            console.error("External API error:", externalRes.status, text);
            return NextResponse.json({ error: "ユーザー登録に失敗しました", detail: text }, { status: externalRes.status });
        }

        return NextResponse.json({ success: true }, { status: 201 });
    } catch (err) {
        console.error("Network or unexpected error:", err);
        return NextResponse.json({ error: "サーバー側で予期せぬエラーが発生しました" }, { status: 500 });
    }
}
