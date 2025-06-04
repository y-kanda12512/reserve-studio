import Stripe from "stripe";

export const findCustomerById = async (customerId: string): Promise<Stripe.Customer | null> => {
    const res = await fetch(`/api/stripe/${customerId}/findCustomer`);

    if (!res.ok) {
        if (res.status === 404) {
            return null;
        }
        throw new Error("stripe findCustomerById returned " + res.status);
    }

    return (await res.json()) as Stripe.Customer | null;
};

export const createCustomer = async (options: { email: string; name: string; metadata: Record<string, string> }): Promise<Stripe.Customer> => {
    const res = await fetch(`/api/stripe/createCustomer`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(options),
    });

    if (!res.ok) {
        throw new Error("createCustomerAPI: failed");
    }
    return (await res.json()) as Stripe.Customer;
};

export const attachCardToCustomer = async (params: { customerId: string; paymentMethodId: string; metadata: Record<string, string> }): Promise<Stripe.PaymentMethod> => {
    const res = await fetch(`/api/stripe/attachCardToCustomer`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(params),
    });

    if (!res.ok) {
        throw new Error("attachCardToCustomerAPI: failed");
    }
    return (await res.json()) as Stripe.PaymentMethod;
};
