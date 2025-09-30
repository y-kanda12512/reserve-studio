export const firebaseDeleteUser = async (uid: string) => {
    const res = await fetch("/api/firebase/deleteUser", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ uid }),
    });

    if (!res.ok) {
        throw new Error(`Failed to delete firebase user: ${res.status}`);
    }

    return await res.json();
};
