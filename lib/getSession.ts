import axios from "axios";
import { cookies } from "next/headers";

export async function getSession() {
  const cookieStore = await cookies();

  try {
    const res = await axios.get(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/me`,
      {
        withCredentials: true,
        headers: {
          Cookie: cookieStore.toString(),
        },
      },
    );

    console.log(res);

    const session = res?.data?.data;

    return session;
  } catch (error) {
    console.log("Session error:", error);
  }
}
