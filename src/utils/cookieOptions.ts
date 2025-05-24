export const cookieOptions = {
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict" as const,
};
