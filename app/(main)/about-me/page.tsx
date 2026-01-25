import Container from "@/components/reusable/Container";
import Image from "next/image";
import { getDoctorInformation } from "@/lib/services/getDoctorInformation";
import { ChevronRight, Calendar, Clock, MapPin, Mail, Phone, Award, Facebook, Linkedin, Twitter, Instagram } from "lucide-react";

export default async function AboutMe() {
  const doctorInformation = await getDoctorInformation();

  const doctorData = doctorInformation?.[0];

  // Format consultation hours
  const consultationHours = `${doctorData?.startTime} - ${doctorData?.endTime}`;

  // Find primary location
  const primaryLocation = doctorData?.locations?.find(loc => loc.isPrimary);
  
  // Format experience with proper suffix
  const experienceText = `${doctorData?.experience}${doctorData?.experience === 1 ? ' year' : ' years'} of experience`;

  // Remove duplicate qualifications
  const uniqueQualifications = doctorData?.qualifications ? 
    Array.from(new Set(doctorData.qualifications)) : [];

  return (
    <section className="py-12 md:py-16 lg:py-[80px]">
      <Container>
        <div className="flex flex-col-reverse lg:flex-row-reverse items-center lg:items-center lg:justify-between gap-10 lg:gap-8">
          {/* About list content */}
          <div className="w-full lg:basis-1/2 lg:w-auto">
            <div className="mb-5">
              <h2 className="text-heading-primary text-2xl sm:text-3xl md:text-4xl font-bold mb-3">
                About Me
              </h2>
            </div>

            <p className="text-paragraph font-medium text-sm md:text-base">
              {doctorData?.specialization} in {doctorData?.hospital}
            </p>

            <div className="mt-6 md:mt-8">
              <p className="text-paragraph text-sm md:text-base leading-relaxed">
                {doctorData?.bio}
              </p>
            </div>

            {/* Doctor's Information Grid */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              {/* Experience */}
              <div className="flex items-start gap-3">
                <div className="bg-primary/10 p-2 rounded-full">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Experience</p>
                  <p className="font-semibold text-heading-primary">{experienceText}</p>
                </div>
              </div>

              {/* Consultation Fee */}
              <div className="flex items-start gap-3">
                <div className="bg-primary/10 p-2 rounded-full">
                  <Calendar className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Consultation Fee</p>
                  <p className="font-semibold text-heading-primary">৳{doctorData?.consultationFee}</p>
                </div>
              </div>

              {/* Session Duration */}
              <div className="flex items-start gap-3">
                <div className="bg-primary/10 p-2 rounded-full">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Session Duration</p>
                  <p className="font-semibold text-heading-primary">{doctorData?.sessionDuration} minutes</p>
                </div>
              </div>

              {/* Contact */}
              <div className="flex items-start gap-3">
                <div className="bg-primary/10 p-2 rounded-full">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Contact</p>
                  <p className="font-semibold text-heading-primary">{doctorData?.contactNumber}</p>
                </div>
              </div>

              {/* Email */}
              {doctorData?.email && (
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 p-2 rounded-full">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <p className="font-semibold text-heading-primary text-sm">{doctorData.email}</p>
                  </div>
                </div>
              )}

              {/* Primary Location */}
              {primaryLocation && (
                <div className="flex items-start gap-3">
                  <div className="bg-primary/10 p-2 rounded-full">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Primary Location</p>
                    <p className="font-semibold text-heading-primary text-sm">{primaryLocation.locationInfo.title}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Social Profiles */}
            {doctorData?.socialProfiles && (
              <div className="mt-8">
                <h4 className="text-heading-primary font-semibold mb-3">Connect with me</h4>
                <div className="flex gap-4">
                  {doctorData.socialProfiles.facebook && (
                    <a 
                      href={doctorData.socialProfiles.facebook} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition"
                    >
                      <Facebook />
                    </a>
                  )}
                  {doctorData.socialProfiles.linkedin && (
                    <a 
                      href={doctorData.socialProfiles.linkedin} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="bg-blue-800 text-white p-2 rounded-full hover:bg-blue-900 transition"
                    >
                      <Linkedin />
                    </a>
                  )}
                  {doctorData.socialProfiles.twitter && (
                    <a 
                      href={doctorData.socialProfiles.twitter} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="bg-blue-400 text-white p-2 rounded-full hover:bg-blue-500 transition"
                    >
                      <Twitter />
                    </a>
                  )}
                  {doctorData.socialProfiles.instagram && (
                    <a 
                      href={doctorData.socialProfiles.instagram} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="bg-pink-600 text-white p-2 rounded-full hover:bg-pink-700 transition"
                    >
                      <Instagram />
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* About image */}
          <div className="w-full lg:w-1/2 order-1 lg:order-2">
            <div className="relative w-full max-w-md mx-auto lg:max-w-none">
              {/* Background Quote Image - Hidden on small mobile */}
              <div className="hidden sm:block absolute top-8 md:top-12 lg:top-16 xl:top-20 right-6 md:right-10 lg:right-14 xl:right-18 -z-1">
                <Image
                  src="/static/images/about-quote.png"
                  alt="Image behind quote picture"
                  height={200}
                  width={200}
                  className="w-28 md:w-36 lg:w-44 xl:w-[200px] h-auto opacity-40 lg:opacity-100"
                />
              </div>

              {/* Doctor Image */}
              <div className="relative w-full">
                <Image
                  src={doctorData?.photoUrl as string}
                  alt="Doctor's about"
                  height={700}
                  width={700}
                  className="w-full h-auto rounded-lg"
                  priority
                />
                
                {/* Designation Badge */}
                {doctorData?.designation && (
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg">
                    <p className="font-semibold text-heading-primary text-sm">{doctorData.designation}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row-reverse items-center justify-between gap-8 lg:gap-12 mt-20">
          {/* About detail image area */}
          <div className="w-full lg:basis-1/2">
            <div className="relative w-full h-[350px] sm:h-[400px] md:h-[450px] lg:h-[500px] max-w-lg mx-auto lg:mx-0">
              {/* Image 1 - Large Operating Room (Top Right) */}
              <div className="absolute top-0 right-0 w-[55%] sm:w-[52%] md:w-[280px] lg:w-[300px] z-10">
                <Image
                  src="/static/images/about-detail-one.png"
                  alt="About detail image"
                  height={600}
                  width={600}
                  className="rounded-lg w-full h-auto shadow-lg"
                />
              </div>

              {/* Image 2 - Surgeon Operating (Bottom Left) */}
              <div className="absolute bottom-0 left-0 w-[58%] sm:w-[55%] md:w-[300px] lg:w-[320px] z-20">
                <Image
                  src="/static/images/about-detail-two.png"
                  alt="About detail image"
                  height={300}
                  width={300}
                  className="rounded-lg w-full h-auto shadow-lg"
                />
              </div>

              {/* Image 3 - Consultation (Center Right, Overlap) */}
              <div className="absolute bottom-[30%] right-[8%] sm:bottom-[32%] sm:right-[10%] md:bottom-[35%] md:right-[12%] w-[35%] sm:w-[32%] md:w-[165px] lg:w-[180px] z-30">
                <Image
                  src="/static/images/about-detail-three.png"
                  alt="About detail image"
                  height={150}
                  width={150}
                  className="rounded-lg w-full h-auto shadow-xl border-4 border-white"
                />
              </div>
            </div>
          </div>

          {/* About detail content area */}
          <div className="w-full lg:w-auto">
            <div className="relative mb-5">
              <h3 className="text-heading-primary font-semibold text-base md:text-lg">
                About
              </h3>
              <div className="after:absolute after:top-1/2 after:left-14 md:after:left-16 after:content-[''] after:w-16 md:after:w-[7%] after:h-[3px] after:bg-primary after:rounded-full"></div>
            </div>
            <h2 className="text-heading-primary text-2xl sm:text-3xl md:text-4xl font-bold mb-3">
              {doctorData?.name}
            </h2>
            <p className="text-paragraph font-medium text-sm md:text-base">
              {doctorData?.specialization} in {doctorData?.hospital}
            </p>

            {/* Additional Information */}
            <div className="mt-4 mb-6 p-4 bg-gray-50 rounded-lg">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <p className="text-sm text-gray-600">Department</p>
                  <p className="font-semibold text-heading-primary">{doctorData?.department}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Consultation Hours</p>
                  <p className="font-semibold text-heading-primary">{consultationHours}</p>
                </div>
                {primaryLocation?.locationInfo?.detail && (
                  <div className="sm:col-span-2">
                    <p className="text-sm text-gray-600">Location Address</p>
                    <p className="font-semibold text-heading-primary text-sm">{primaryLocation.locationInfo.detail}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Qualifications List */}
            <div className="mt-2">
              <h4 className="text-heading-primary font-semibold mb-4">Qualifications</h4>
              <ul className="space-y-4 md:space-y-5">
                {uniqueQualifications?.map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start md:items-center gap-x-2"
                  >
                    <span className="inline-block bg-primary p-0 rounded text-white flex-shrink-0 mt-1 md:mt-0">
                      <ChevronRight
                        size={22}
                        className="md:w-[25px] md:h-[25px]"
                      />
                    </span>
                    <p className="text-heading-primary font-semibold text-sm md:text-base leading-relaxed">
                      {item}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* All Locations */}
            {doctorData?.locations && doctorData.locations.length > 0 && (
              <div className="mt-8">
                <h4 className="text-heading-primary font-semibold mb-4">Practice Locations</h4>
                <div className="space-y-4">
                  {doctorData.locations.map((location, index) => (
                    <div key={index} className="p-3 border border-gray-200 rounded-lg">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-semibold text-heading-primary">{location.locationInfo.title}</p>
                          <p className="text-sm text-gray-600 mt-1">{location.locationInfo.detail}</p>
                          {location.locationInfo.phone && (
                            <p className="text-sm text-gray-600 mt-1">Phone: {location.locationInfo.phone}</p>
                          )}
                          {location.locationInfo.email && (
                            <p className="text-sm text-gray-600 mt-1">Email: {location.locationInfo.email}</p>
                          )}
                        </div>
                        {location.isPrimary && (
                          <span className="bg-primary text-white text-xs px-2 py-1 rounded">Primary</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}