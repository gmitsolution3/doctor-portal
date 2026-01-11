"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Container from "../reusable/Container";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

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

export default function HeroSlider() {
  return (
    <section className="relative w-full overflow-hidden">
      <Swiper
        loop={true}
        modules={[Autoplay, Pagination]}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        scrollbar={{
          hide: true,
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        speed={1000}
        className="hero-swiper"
      >
        {sliderData.map((slide) => (
          <SwiperSlide key={slide.id}>
            <section
              className="min-h-[500px] sm:min-h-[600px] md:min-h-[700px] lg:min-h-[800px] w-full relative z-1 flex items-center"
              style={{
                background: `url(${slide.img})`,
                backgroundSize: "cover",
                backgroundPosition: "center center",
                backgroundRepeat: "no-repeat",
              }}
            >
              {/* Dark Overlay with Gradient */}
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/40 via-black/50 to-black/70 -z-1"></div>

              <Container>
                <div className="max-w-5xl mx-auto text-center text-white px-4 sm:px-6 py-16 md:py-20 lg:py-24">
                  {/* Heading with Animation */}
                  <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-6xl font-bold leading-tight md:leading-snug mb-4 md:mb-6 animate-fadeInUp">
                    {slide.title}
                  </h2>

                  {/* Description with Animation */}
                  <p className="text-base sm:text-lg md:text-lg font-normal text-white/95 leading-relaxed max-w-3xl mx-auto mb-6 md:mb-8 lg:mb-10 animate-fadeInUp animation-delay-200">
                    {slide.description}
                  </p>

                  {/* CTA Buttons with Animation */}
                  <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 md:gap-5 mx-auto justify-center animate-fadeInUp animation-delay-400">
                    <Button
                      asChild
                      size="lg"
                      className="w-full sm:w-auto h-14 px-6 sm:px-7 md:px-8 lg:px-10 text-sm sm:text-base md:text-lg shadow-2xl hover:shadow-brand-primary/50 hover:scale-105 transition-all duration-300"
                    >
                      <Link
                        href={slide.onlineConsultancyUrl}
                        className="flex items-center justify-center gap-2 md:gap-3"
                      >
                        <span>Online Consultancy</span>
                        <ArrowRight className="w-4 h-4 md:w-5 md:h-5 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </Button>

                    <Button
                      asChild
                      variant="outline"
                      size="lg"
                      className="w-full sm:w-auto h-14 px-6 sm:px-7 md:px-8 lg:px-10 text-sm sm:text-base md:text-lg  border-white backdrop-blur-sm text-white hover:bg-white hover:text-brand-primary shadow-2xl hover:scale-105 transition-all duration-300"
                    >
                      <Link
                        href={slide.appointmentBookUrl}
                        className="flex items-center justify-center gap-2 md:gap-3"
                      >
                        <span>Book an Appointment</span>
                        <ArrowRight className="w-4 h-4 md:w-5 md:h-5 transition-transform group-hover:translate-x-1" />
                      </Link>
                    </Button>
                  </div>

                  {/* Trust Indicators */}
                  <div className="mt-8 md:mt-12 flex flex-wrap items-center justify-center gap-4 md:gap-8 text-xs md:text-sm text-white/80 animate-fadeInUp animation-delay-600">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <span>Available 24/7</span>
                    </div>
                    <div className="hidden sm:block w-px h-4 bg-white/30"></div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                      <span>Expert Care</span>
                    </div>
                    <div className="hidden sm:block w-px h-4 bg-white/30"></div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                      <span>Trusted by Thousands</span>
                    </div>
                  </div>
                </div>
              </Container>

              {/* Scroll Indicator (Desktop Only) */}
              <div className="hidden lg:block absolute bottom-15 left-1/2 -translate-x-1/2 animate-bounce">
                <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
                  <div className="w-1 h-3 bg-white/70 rounded-full animate-pulse"></div>
                </div>
              </div>
            </section>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Pagination Styles */}
      <style jsx global>{`
        .hero-swiper .swiper-pagination {
          bottom: 24px !important;
        }

        .hero-swiper .swiper-pagination-bullet {
          width: 12px;
          height: 12px;
          background: rgba(255, 255, 255, 0.5);
          opacity: 1;
          transition: all 0.3s ease;
        }

        .hero-swiper .swiper-pagination-bullet-active {
          width: 32px;
          border-radius: 6px;
          background: white;
        }

        @media (max-width: 640px) {
          .hero-swiper .swiper-pagination {
            bottom: 16px !important;
          }

          .hero-swiper .swiper-pagination-bullet {
            width: 8px;
            height: 8px;
          }

          .hero-swiper .swiper-pagination-bullet-active {
            width: 24px;
          }
        }

        /* Animations */
        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fadeInDown {
          animation: fadeInDown 0.8s ease-out;
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
          animation-fill-mode: both;
        }

        .animation-delay-400 {
          animation-delay: 0.4s;
          animation-fill-mode: both;
        }

        .animation-delay-600 {
          animation-delay: 0.6s;
          animation-fill-mode: both;
        }
      `}</style>
    </section>
  );
}
