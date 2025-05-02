import { NextRequest } from "next/server";

export async function GET(req: NextRequest, context: { params: Promise<{ storeId: string }> }) {
    const { storeId } = await context.params;
    const queryStr = req.nextUrl.search;

    console.log("Storeへのクエリ確認", queryStr);

    const res = await fetch(`${process.env.REST_API_URL}/stores/${storeId}${queryStr}`);

    console.log("Storeレスポンス確認", res);

    if (!res.ok) {
        return new Response("external api error", { status: res.status });
    }

    return Response.json(await res.json());
}
