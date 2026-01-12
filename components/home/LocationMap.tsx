import MapCard from "./../reusable/MapCard";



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
        <MapCard posix={[23.815600807901664, 90.3652362101854]} />

        <MapCard posix={[23.737528996738938, 90.40144018175148]} />
      </div>
    </div>
  );
}
