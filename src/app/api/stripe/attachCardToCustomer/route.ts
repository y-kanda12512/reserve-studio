import { stripeSecret } from "@/libs/stripeServer";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { customerId, paymentMethodId } = body as {
            customerId: string;
            paymentMethodId: string;
        };

        if (!customerId || !paymentMethodId) {
            return NextResponse.json({ error: "Missing 'customerId' or 'paymentMethodId' in request body" }, { status: 400 });
        }

        const attachedPm = await stripeSecret.paymentMethods.attach(paymentMethodId, {
            customer: customerId,
        });

        return NextResponse.json(attachedPm, { status: 200 });
    } catch (error: unknown) {
        console.error("attachCardToCustomer error:", error);
        return NextResponse.json({ error: "Failed to attach PaymentMethod to customer" }, { status: 500 });
    }
}
