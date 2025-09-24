import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest, context: { params: Promise<{ userId: string }> }) {
    const { userId } = await context.params;
    const queryStr = req.nextUrl.search;

    const res = await fetch(`${process.env.API_URL}/users/${userId}/reservations${queryStr}`);

    if (res.status === 404) {
        return NextResponse.json([], { status: 200 });
    }

    if (!res.ok) {
        return new Response("external api error", { status: res.status });
    }

    return NextResponse.json(await res.json());
}
