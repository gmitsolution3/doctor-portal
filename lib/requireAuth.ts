import { getSession } from "./getSession";
import { redirect } from "next/navigation";

export async function requireAuth(roles?: string[]) {
  const session = await getSession();

  if (!session) redirect("/login");

  if (roles && !roles.includes(session.role)) {
    redirect("/forbidden");
  }

  return session;
}
