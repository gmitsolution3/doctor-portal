export async function getDoctorInformation() {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/doctor-profile`,
      {
        next: { revalidate: 300 },
      },
    );

    return await res.json();
  } catch (error) {
    console.log("Error fetching doctor information:", error);
  }
}
