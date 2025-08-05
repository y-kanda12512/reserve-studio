import { NextRequest } from "next/server";

export async function GET(req: NextRequest, context: { params: Promise<{ reservationId: string }> }) {
    const { reservationId } = await context.params;
    const queryStr = req.nextUrl.search;

    const res = await fetch(`${process.env.API_URL}/reservations/${reservationId}${queryStr}`);

    if (!res.ok) {
        return new Response("external api error", { status: res.status });
    }

    return Response.json(await res.json());
}

export async function POST(req: NextRequest, context: { params: Promise<{ reservationId: string }> }) {
    const { reservationId } = await context.params;
    const body = await req.json();

    const response = await fetch(`${process.env.API_URL}/reservations/${reservationId}/cancel`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
    });

    if (!response.ok) {
        return new Response("external api error", { status: response.status });
    }

    return Response.json(await response.json());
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
