import { ContactBody } from "./types";

export const postContact = async (body: ContactBody) => {
    const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
    });

    if (!res.ok) {
        throw new Error(`Failed to post estimate: ${res.status}`);
    }

    return res.json();
};
