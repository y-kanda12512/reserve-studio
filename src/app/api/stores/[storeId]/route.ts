import { NextRequest } from "next/server";

export async function GET(req: NextRequest, context: { params: Promise<{ storeId: string }> }) {
    const { storeId } = await context.params;
    const queryStr = req.nextUrl.search;

    console.log("Storeへのクエリ確認", queryStr);

    console.log("REST_API_URL=", process.env.REST_API_URL);

    const res = await fetch(`${process.env.REST_API_URL}/stores/${storeId}${queryStr}`);

    console.log("店舗レスポンス確認", res);

    if (!res.ok) {
        return new Response("external api error", { status: res.status });
    }

    return Response.json(await res.json());
}
