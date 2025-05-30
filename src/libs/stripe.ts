import Stripe from "stripe";
import { loadStripe } from "@stripe/stripe-js";

const secretKey = process.env.STRIPE_SECRET_KEY;
if (!secretKey) {
    throw new Error("Missing STRIPE_SECRET_KEY environment variable");
}
export const stripeSecret = new Stripe(secretKey);

const publicKey = process.env.NEXT_PUBLIC_STRIPE_PUBLIC_KEY;
if (!publicKey) {
    throw new Error("Missing NEXT_PUBLIC_STRIPE_PUBLIC_KEY environment variable");
}
export const stripePromise = loadStripe(publicKey);
