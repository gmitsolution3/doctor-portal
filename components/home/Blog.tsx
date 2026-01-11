"use client";

import Container from "../reusable/Container";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

export default function Blog() {
  const blogs = [
    {
      id: 1,
      title: "How Virtual Care is Transforming Healthcare",
      description:
        "Explore how telemedicine is reshaping patient care, improving accessibility, and reducing healthcare costs. Learn about the latest technologies, benefits",
      image: "/static/images/blog_one.png",
      tag: "Tagline Text / 14 April 2025",
    },
    {
      id: 2,
      title: "Understanding Mental Health: Breaking the Stigma",
      description:
        "Explore how telemedicine is reshaping patient care, improving accessibility, and reducing healthcare costs. Learn about the latest technologies, benefits",
      image: "/static/images/blog_two.png",
      tag: "Tagline Text / 14 April 2025",
    },
    {
      id: 3,
      title: "Heart Health 101: Preventing Cardiovascular Diseases",
      description:
        "Explore how telemedicine is reshaping patient care, improving accessibility, and reducing healthcare costs. Learn about the latest technologies, benefits",
      image: "/static/images/blog_three.png",
      tag: "Tagline Text / 14 April 2025",
    },
    {
      id: 4,
      title: "How Virtual Care is Transforming Healthcare",
      description:
        "Explore how telemedicine is reshaping patient care, improving accessibility, and reducing healthcare costs. Learn about the latest technologies, benefits",
      image: "/static/images/blog_one.png",
      tag: "Tagline Text / 14 April 2025",
    },
    {
      id: 5,
      title: "Understanding Mental Health: Breaking the Stigma",
      description:
        "Explore how telemedicine is reshaping patient care, improving accessibility, and reducing healthcare costs. Learn about the latest technologies, benefits",
      image: "/static/images/blog_two.png",
      tag: "Tagline Text / 14 April 2025",
    },
    {
      id: 6,
      title: "Heart Health 101: Preventing Cardiovascular Diseases",
      description:
        "Explore how telemedicine is reshaping patient care, improving accessibility, and reducing healthcare costs. Learn about the latest technologies, benefits",
      image: "/static/images/blog_three.png",
      tag: "Tagline Text / 14 April 2025",
    },
  ];

  return (
    <section className="py-12 md:py-16 lg:py-20 xl:py-[80px]">
      <Container>
        {/* Blog heading */}
        <div className="text-center mb-8 md:mb-10 lg:mb-12">
          <h2 className="text-heading-primary text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4 px-4">
            Read all my latest{" "}
            <span className="text-primary border-b-2 border-primary">
              Blog
            </span>
          </h2>
          <p className="max-w-full sm:max-w-2xl md:max-w-xl mx-auto text-paragraph-secondary text-sm md:text-base px-4">
            Lorem Ipsum is simply dummy text of the printing and
            typesetting industry. Lorem Ipsum has printing and
            typesetting
          </p>
        </div>

        {/* Blog Card Slider */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <Swiper
            loop={true}
            spaceBetween={20}
            modules={[Autoplay, Navigation]}
            navigation={{
              prevEl: ".blog-swiper-button-prev",
              nextEl: ".blog-swiper-button-next",
            }}
            autoplay={{
              delay: 2000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 24,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
            }}
            className="blog-swiper"
          >
            {blogs.map((blog) => (
              <SwiperSlide key={blog.id}>
                <div className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 h-full flex flex-col group">
                  {/* Image Section */}
                  <div className="relative h-44 sm:h-48 md:h-52 overflow-hidden">
                    <img
                      src={blog.image}
                      alt={blog.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                  {/* Content Section */}
                  <div className="p-4 sm:p-5 md:p-6 flex-1 flex flex-col">
                    {/* Tagline and Date */}
                    <div className="text-xs text-gray-400 mb-2 md:mb-3">
                      {blog.tag}
                    </div>

                    {/* Title */}
                    <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 mb-2 md:mb-3 leading-tight line-clamp-2">
                      {blog.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-3 md:mb-4 line-clamp-3 flex-1">
                      {blog.description}
                    </p>

                    {/* Continue Reading Link */}
                    <a
                      href="#"
                      className="inline-flex items-center text-blue-500 font-semibold text-xs sm:text-sm hover:text-blue-600 transition-colors group/link mt-auto"
                    >
                      Continue Reading
                      <ArrowRight className="ml-2 w-3 h-3 sm:w-4 sm:h-4 group-hover/link:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Buttons */}
          <button
            className="blog-swiper-button-prev absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-12 sm:h-12 bg-white hover:bg-brand-primary border-2 border-gray-200 hover:border-brand-primary rounded-full shadow-lg flex items-center justify-center transition-all duration-300 group -translate-x-1/2 lg:-translate-x-6"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700 group-hover:text-white transition-colors" />
          </button>
          
          <button
            className="blog-swiper-button-next absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 sm:w-12 sm:h-12 bg-white hover:bg-brand-primary border-2 border-gray-200 hover:border-brand-primary rounded-full shadow-lg flex items-center justify-center transition-all duration-300 group translate-x-1/2 lg:translate-x-6"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700 group-hover:text-white transition-colors" />
          </button>
        </div>
      </Container>

      {/* Custom Styles */}
      <style jsx global>{`
        .blog-swiper .swiper-slide {
          height: auto;
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        /* Ensure navigation buttons are always visible */
        .blog-swiper-button-prev,
        .blog-swiper-button-next {
          cursor: pointer;
        }

        .blog-swiper-button-prev.swiper-button-disabled,
        .blog-swiper-button-next.swiper-button-disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      `}</style>
    </section>
  );
}