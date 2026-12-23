import Container from "../reusable/Container";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import AboutCountUp from "../AboutCountUp";
import { getDoctorInformation } from "@/lib/services/getDoctorInformation";

export default async function About() {
  const doctorInformation = await getDoctorInformation();

  const doctorData = doctorInformation?.[0];

  return (
    <section className="py-12 md:py-16 lg:py-[80px]">
      <Container>
        <div className="flex flex-col-reverse lg:flex-row items-center lg:items-center lg:justify-between gap-10 lg:gap-8">
          {/* About list content */}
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

            <ul className="mt-6 md:mt-8 space-y-4 md:space-y-5 lg:max-w-3/5">
              {doctorData?.qualifications?.map((item, i) => (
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
              {doctorData?.photoUrl && (
                <div className="relative w-full">
                  <Image
                    src={doctorData.photoUrl}
                    alt={doctorData?.name || "Doctor's about"}
                    height={700}
                    width={700}
                    className="w-full h-auto rounded-lg"
                    priority
                  />
                </div>
              )}

              {/* Success Counter Card */}
              <div className="absolute bottom-4 sm:bottom-6 md:bottom-10 lg:bottom-16 xl:bottom-20 left-1/2 -translate-x-1/2 sm:left-0 sm:translate-x-0 w-[85%] sm:w-auto">
                <div className="bg-gradient-to-b bg-white from-[#1DB8F0]/10 to-[#1145AF]/10 sm:w-[240px] md:w-[270px] lg:w-[300px] xl:w-[320px] px-4 md:px-5 lg:px-6 py-6 md:py-8 lg:py-10 rounded-lg text-center shadow-xl relative overflow-hidden">
                  {/* Decorative Element */}
                  <div className="absolute -top-2 md:-top-3 -left-2 md:-left-3 rounded-tl-lg">
                    <Image
                      src="/static/images/about-elipsis.png"
                      alt="About section elipsis shape"
                      height={100}
                      width={100}
                      className="w-16 md:w-20 lg:w-24 xl:w-[100px] h-auto"
                    />
                  </div>

                  {/* Counter */}
                  <h4 className="text-primary text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-1 md:mb-2">
                    <AboutCountUp count={826} /> +
                  </h4>

                  {/* Label */}
                  <p className="text-heading-primary font-semibold text-xs md:text-sm lg:text-base">
                    Successful Operations
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
