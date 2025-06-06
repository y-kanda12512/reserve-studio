import { NextRequest } from "next/dist/server/web/spec-extension/request";
import { NextResponse } from "next/server";

export async function PATCH(req: NextRequest, context: { params: Promise<{ reservationId: string }> }) {
    const { reservationId } = await context.params;
    const authHeader = req.headers.get("authorization") || "";
    const body = await req.json();

    const res = await fetch(`${process.env.API_URL}/reservations/${reservationId}`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json",
            Authorization: authHeader,
        },
        body: JSON.stringify(body),
    });

    if (!res.ok) {
        const text = await res.text();
        let errorPayload: unknown;

        try {
            // JSON ならパースしてオブジェクトとして返す
            errorPayload = JSON.parse(text);
        } catch {
            // JSON でなければ文字列をそのまま返す
            errorPayload = text;
        }

        return NextResponse.json({ error: errorPayload }, { status: res.status });
    }

    return Response.json(await res.json());
}
