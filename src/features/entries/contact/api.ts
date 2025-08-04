import { ContactBody } from "./types";

export const postContact = async (body: ContactBody) => {
    const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
    });

    if (!response.ok) {
        throw new Error(`Failed to post estimate: ${response.status}`);
    }

    return response.json();
};
