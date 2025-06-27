export const firebaseGetUserByEmail = async (email: string) => {
    const response = await fetch("/api/firebase/email-exists", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
    });

    if (!response.ok) {
        throw new Error(`Failed to get firebase user: ${response.status}`);
    }

    const { exists } = (await response.json()) as { exists: boolean };
    return exists;
};
