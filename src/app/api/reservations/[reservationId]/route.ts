import { NextRequest } from "next/server";

export async function GET(req: NextRequest, context: { params: Promise<{ reservationId: string }> }) {
    const { reservationId } = await context.params;
    const queryStr = req.nextUrl.search;

    const res = await fetch(`${process.env.API_URL}/reservations/${reservationId}${queryStr}`);

    console.log("予約レスポンス確認", res);

    if (!res.ok) {
        return new Response("external api error", { status: res.status });
    }

    return Response.json(await res.json());
}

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
        return new Response("external api error", { status: res.status });
    }

    return Response.json(await res.json());
}
