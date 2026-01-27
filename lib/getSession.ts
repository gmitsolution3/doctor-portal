import axios from "@/lib/axios";
import { cookies } from "next/headers";

export async function getSession() {
  const cookieStore = await cookies();

  try {
    const res = await axios.get(`/auth/me`, {
      headers: {
        Cookie: cookieStore.toString(),
      },
    });

    const session = res?.data?.data;

    return session;
  } catch (error) {
    console.log("Session error:", error);
  }
}
