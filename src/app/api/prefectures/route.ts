import { NextRequest } from "next/server";

export async function GET(req: NextRequest) {
    const queryStr = req.nextUrl.search;

    const res = await fetch(`${process.env.API_URL}/prefectures/${queryStr}`);

    console.log("prefecturesレスポンス確認", res);

    if (!res.ok) {
        return new Response("external api error", { status: res.status });
    }

    return Response.json(await res.json());
}
