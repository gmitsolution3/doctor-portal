export interface IDoctorService {
  _id: string;
  title: string;
  description: string;
  image: string;
}

export async function getServices() {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/doctor-service`,
      {
        cache: "no-store",
      },
    );

    const data = await res.json();

    return (data?.data as IDoctorService[]) ?? [];
  } catch (error) {
    console.log("Error fetching services:", error);
    return [];
  }
}
