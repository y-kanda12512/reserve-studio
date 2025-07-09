import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function redirectIfLogin(redirectPath: string) {
  const cookieStore = await cookies();
  const userId = cookieStore.get("userId")?.value;

  if (userId) {
    redirect(redirectPath);
  };
};
