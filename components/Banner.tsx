"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/scrollbar";

import Container from "./reusable/Container";
import Link from "next/link";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";
import { Autoplay, Scrollbar } from "swiper/modules";

const sliderData = [
  {
    id: 1,
    img: "/static/images/slider_one.png",
    title: "Your Trusted Specialist in Internal Medicine",
    description:
      "Over 15 years of experience in preventive care, chronic disease management, and patient-centered healthcare. Providing compassionate care, accurate diagnosis.",
    appointmentBookUrl: "/",
    onlineConsultancyUrl: "/",
  },
  {
    id: 2,
    img: "/static/images/slider_two.png",
    title: "Your Trusted Specialist in Internal Medicine",
    description:
      "Over 15 years of experience in preventive care, chronic disease management, and patient-centered healthcare. Providing compassionate care, accurate diagnosis.",
    appointmentBookUrl: "/",
    onlineConsultancyUrl: "/",
  },
  {
    id: 3,
    img: "/static/images/slider_three.png",
    title: "Your Trusted Specialist in Internal Medicine",
    description:
      "Over 15 years of experience in preventive care, chronic disease management, and patient-centered healthcare. Providing compassionate care, accurate diagnosis.",
    appointmentBookUrl: "/",
    onlineConsultancyUrl: "/",
  },
  {
    id: 4,
    img: "/static/images/slider_four.png",
    title: "Your Trusted Specialist in Internal Medicine",
    description:
      "Over 15 years of experience in preventive care, chronic disease management, and patient-centered healthcare. Providing compassionate care, accurate diagnosis.",
    appointmentBookUrl: "/",
    onlineConsultancyUrl: "/",
  },
];

export default function Banner() {
  return (
    <section>
      <Swiper
        loop={true}
        modules={[Autoplay, Scrollbar]}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false,
        }}
        scrollbar={{
          hide: true,
        }}
      >
        {sliderData.map((slide) => (
          <SwiperSlide key={slide.id}>
            <section
              className="py-16 md:py-20 lg:py-[150px] w-full relative z-1"
              style={{
                background: `url(${slide.img})`,
                backgroundSize: "cover",
                backgroundPosition: "center center",
                backgroundRepeat: "no-repeat",
                backgroundAttachment: "fixed",
              }}
            >
              {/* Dark Overlay */}
              <div className="absolute top-0 left-0 w-full h-full bg-black/30 -z-1"></div>

              <Container>
                <div className="mx-auto text-center text-white px-4 sm:px-6 mt-30">
                  {/* Heading */}
                  <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight md:leading-snug max-w-2xl mx-auto">
                    {slide.title}
                  </h2>

                  {/* Description */}
                  <p className="my-5 md:my-6 font-normal text-sm sm:text-base md:text-lg text-white/90 leading-relaxed max-w-3xl mx-auto">
                    {slide.description}
                  </p>

                  {/* CTA Buttons */}
                  <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5 mx-auto justify-center mt-6 md:mt-8">
                    <Button
                      asChild
                      size="lg"
                      className="w-full sm:w-auto h-12 md:h-14 px-6 md:px-8 text-sm md:text-base"
                    >
                      <Link
                        href={slide.appointmentBookUrl}
                        className="flex items-center justify-center gap-2"
                      >
                        <span>Book an appointment</span>
                        <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
                      </Link>
                    </Button>

                    <Button
                      asChild
                      variant="outline"
                      size="lg"
                      className="w-full sm:w-auto h-12 md:h-14 px-6 md:px-8 text-sm md:text-base border-white text-white hover:bg-white hover:text-brand-primary"
                    >
                      <Link
                        href={slide.onlineConsultancyUrl}
                        className="flex items-center justify-center gap-2"
                      >
                        <span>Online Consultancy</span>
                        <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </Container>
            </section>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
