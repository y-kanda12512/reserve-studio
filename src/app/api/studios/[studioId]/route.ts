import { NextRequest } from "next/server";

export async function GET(req: NextRequest, { params }: { params: { studioId: string } }) {
    const queryStr = req.nextUrl.search;

    const res = await fetch(`${process.env.API_URL}/stores/${params.studioId}?${queryStr}`, { headers: { Authorization: `Bearer ${process.env.API_TOKEN}` } });

    if (!res.ok) {
        return new Response("external api error", { status: res.status });
    }

    return Response.json(await res.json());
}
