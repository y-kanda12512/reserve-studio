import { contactBody } from "../types";

export const postContact = async (body: contactBody, idToken: string): Promise<any> => {
    const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: idToken,
        },
        body: JSON.stringify(body),
    });

    if (!response.ok) {
        throw new Error(`Failed to post estimate: ${response.status}`);
    };

    return response.json();
};
