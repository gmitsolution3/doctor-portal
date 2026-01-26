export async function getServiceById(id: string) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/doctor-service/detail/${id}`,
      {
        next: { revalidate: 300 },
      },
    );

    const data = await res.json();

    return data?.data
  } catch (error) {
    console.log("Error fetching services:", error);
  }
}
