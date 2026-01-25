import Container from "./../reusable/Container";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Button } from "../ui/button";
import Link from "next/link";
import { getDoctorInformation } from "@/lib/services/getDoctorInformation";

export default async function AboutDetail() {
  const doctorInformation = await getDoctorInformation();

  const doctorData = doctorInformation?.[0];

  return (
    <section className="py-12 md:py-16 lg:py-20 xl:py-[80px] bg-gray-100/20">
      <Container>
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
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
          <div className="w-full lg:basis-1/2">
            <div className="w-full">
              {/* Section Label */}
              <div className="relative mb-4 md:mb-5">
                <h3 className="text-heading-primary font-semibold text-base md:text-lg">
                  Know more about me
                </h3>
                <div className="absolute top-1/2 left-[185px] md:left-[210px] w-12 md:w-16 h-[3px] bg-primary rounded-full"></div>
              </div>

              {/* Doctor Name */}
              <h2 className="text-heading-primary text-2xl sm:text-3xl md:text-4xl font-bold mb-2 md:mb-3">
                {doctorData?.name}
              </h2>

              {/* Subtitle */}
              <p className="text-paragraph font-medium text-sm md:text-base mb-6 md:mb-8">
                {doctorData?.specialization} in {doctorData?.hospital}{" "}
                - {doctorData?.name}
              </p>

              {/* Description */}
              <div className="mt-6 md:mt-8">
                <p className="text-paragraph text-sm md:text-base leading-relaxed">
                  {doctorData?.bio}
                </p>
              </div>

              {/* Read More Button */}
              <Button
                variant="ghost"
                className="text-primary hover:text-primary hover:bg-transparent group p-0 mt-4 md:mt-5 font-semibold text-sm md:text-base"
                asChild
              >
                <Link href="/about-me">
                  Read More{" "}
                  <span className="group-hover:translate-x-1 duration-300 transition-transform">
                    <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
                  </span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
