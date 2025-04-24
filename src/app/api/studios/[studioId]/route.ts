import { NextRequest } from "next/server";

export async function GET(req: NextRequest, { params }: { params: { studioId: string } }) {
    const queryStr = req.nextUrl.search;

    const extRes = await fetch(`${process.env.API_URL}/stores/${params.studioId}?${queryStr}`, { headers: { Authorization: `Bearer ${process.env.API_TOKEN}` } });

    if (!extRes.ok) {
        return new Response("external api error", { status: extRes.status });
    }

    return Response.json(await extRes.json());
}
