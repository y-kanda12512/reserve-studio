import { NextRequest } from "next/server";

export async function GET(req: NextRequest, context: { params: Promise<{ roomId: string }> }) {
    const { roomId } = await context.params;
    const queryStr = req.nextUrl.search;

    console.log("Roomへのクエリ確認", queryStr);

    const res = await fetch(`${process.env.REST_API_URL}/rooms/${roomId}${queryStr}`);

    console.log("Roomレスポンス確認", res);

    if (!res.ok) {
        return new Response("external api error", { status: res.status });
    }

    return Response.json(await res.json());
}
