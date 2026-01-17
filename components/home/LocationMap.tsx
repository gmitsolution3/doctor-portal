import MapCard from "./../reusable/MapCard";

const locationList = [
  {
    id: 1,
    geolocation: {
      lat: 23.815600807901664,
      long: 90.3652362101854,
    },
    locationInfo: {
      title: "Location 01",
      detail: "1/A Segun Bagicha Rd, Dhaka 1000",
      email: "info@sdfdfsdfsdf.org",
    },
  },
  {
    id: 2,
    geolocation: {
      lat: 23.737528996738938,
      long: 90.40144018175148,
    },
    locationInfo: {
      title: "Location 02",
      detail: "1/A Segun Bagicha Rd, Dhaka 1000",
      email: "info@sdfdfsdfsdf.org",
    },
  },
];

export default function LocationMap() {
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
        {locationList.map((location) => (
          <MapCard
            key={location.id}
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
