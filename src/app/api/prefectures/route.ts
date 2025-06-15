import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    const queryStr = req.nextUrl.search;

    const response = await fetch(`${process.env.API_URL}/prefectures${queryStr}`);

    if (!response.ok) {
        return NextResponse.json({ error: "Internal error" }, { status: response.status });
    }

    return NextResponse.json(await response.json());
}
