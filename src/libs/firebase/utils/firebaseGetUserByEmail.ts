export const firebaseGetUserByEmail = async (email: string) => {
    const res = await fetch("/api/firebase/emailExists", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
    });

    if (!res.ok) {
        throw new Error(`Failed to get firebase user: ${res.status}`);
    }

    const { exists } = (await res.json()) as { exists: boolean };
    return exists;
};
