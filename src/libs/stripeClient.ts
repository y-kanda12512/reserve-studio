import { loadStripe, Stripe } from "@stripe/stripe-js";

const publicKey = process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY;
if (!publicKey) {
    throw new Error("Missing NEXT_PUBLIC_STRIPE_PUBLIC_KEY environment variable");
}

export const stripePromise: Promise<Stripe | null> = loadStripe(publicKey);
