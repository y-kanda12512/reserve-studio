import { NextResponse } from "next/server";
import { stripeSecret } from "@/libs/stripeServer";
import Stripe from "stripe";

export async function GET(context: { params: Promise<{ customerId: string }> }) {
    const { customerId } = await context.params;
    try {
        const customer = await stripeSecret.customers.retrieve(customerId);

        if ("deleted" in customer && customer.deleted === true) {
            return NextResponse.json(null, { status: 404 });
        }

        return NextResponse.json(customer as Stripe.Customer);
    } catch (error: unknown) {
        if (error instanceof Stripe.errors.StripeError && error.statusCode === 404) {
            return NextResponse.json(null, { status: 404 });
        }

        console.error(error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
