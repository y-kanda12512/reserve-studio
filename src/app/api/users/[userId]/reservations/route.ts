import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest, context: { params: Promise<{ userId: string }> }) {
    const { userId } = await context.params;
    const queryStr = req.nextUrl.search;

    const response = await fetch(`${process.env.API_URL}/users/${userId}/reservations${queryStr}`);

    console.log("reservationsレスポンス確認", response);

    if (response.status === 404) {
        return NextResponse.json([], { status: 200 });
    }

    if (!response.ok) {
        return new Response("external api error", { status: response.status });
    }

    return NextResponse.json(await response.json());
}
