import { NextRequest } from "next/server";

export async function GET(req: NextRequest, context: { params: Promise<{ storeId: string }> }) {
    const { storeId } = await context.params;
    const queryStr = req.nextUrl.search;

    const res = await fetch(`${process.env.REST_API_URL}/stores/${storeId}/equipments${queryStr}`);

    console.log("機材レスポンス確認", res);

    if (!res.ok) {
        return new Response("external api error", { status: res.status });
    }

    return Response.json(await res.json());
}
