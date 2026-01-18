import MapCard from "./../reusable/MapCard";
import { getDoctorInformation } from "@/lib/services/getDoctorInformation";
import { IDoctorLocation } from "@/types/doctorProfile.type";

export default async function LocationMap() {
  const doctorInformationData = await getDoctorInformation();

  const doctorInformation = doctorInformationData?.[0];
  const locationList = doctorInformation?.locations || [];

  return (
    <div>
      {/* Map heading */}
      <div className="text-center mb-8 md:mb-10 lg:mb-12">
        <h2 className="text-heading-primary text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4 px-4">
          Find me on my{" "}
          <span className="text-primary">Location?</span>
        </h2>
        <p className="max-w-full sm:max-w-2xl md:max-w-xl mx-auto text-paragraph-secondary text-sm md:text-base px-4">
          Hello! I’m Dr. Lorem Ipsum, a dedicated physician with a
          deep passion for helping people live healthier
        </p>
      </div>

      {/* Map card content */}
      <div className="-z-50 flex flex-col lg:flex-row gap-x-5">
        {locationList?.map((location: IDoctorLocation, i: number) => (
          <MapCard
            key={i}
            posix={[
              location.geolocation.lat,
              location.geolocation.long,
            ]}
            locationInfo={location.locationInfo}
          />
        ))}
      </div>
    </div>
  );
}
