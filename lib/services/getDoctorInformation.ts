import { IDoctorProfile } from "@/types/doctorProfile.type";

export async function getDoctorInformation() {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/doctor-profile`,
      {
        next: { revalidate: 300 },
      },
    );

    const data = await res.json();

    return data?.data as IDoctorProfile[];
  } catch (error) {
    console.log("Error fetching doctor information:", error);
  }
}
