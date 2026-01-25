import Container from "@/components/reusable/Container";
import Image from "next/image";
import { getDoctorInformation } from "@/lib/services/getDoctorInformation";
import { ChevronRight } from "lucide-react";

export default async function AboutMe() {
  const doctorInformation = await getDoctorInformation();

  const doctorData = doctorInformation?.[0];

  console.log(doctorData)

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
        </div>
      </Container>
    </section>
  );
}
