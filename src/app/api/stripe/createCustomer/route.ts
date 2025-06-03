import { stripeSecret } from "@/libs/stripeServer";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { email, name, metadata } = body as {
            email: string;
            name: string;
            metadata: Record<string, string>;
        };

        if (!email || !name) {
            return NextResponse.json({ error: "Missing 'email' or 'name' in request body" }, { status: 400 });
        }

        const customer = await stripeSecret.customers.create({
            email,
            name,
            metadata,
        });

        return NextResponse.json(customer, { status: 201 });
    } catch (error: unknown) {
        console.error("createCustomer error:", error);
        return NextResponse.json({ error: "Failed to create customer" }, { status: 500 });
    }
}
