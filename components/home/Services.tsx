import Container from "../reusable/Container";
import Image from "next/image";
import { Button } from "../ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ServiceCard from "./../reusable/ServiceCard";

const serviceData = [
  {
    id: 1,
    title: "Fertility Centre",
    description:
      "Explore our wide range of medical specialties, led by...",
    image: "/static/images/service_one.png",
  },
  {
    id: 2,
    title: "Lithotripsy",
    description:
      "Explore our wide range of medical specialties, led by...",
    image: "/static/images/service_two.png",
  },
  {
    id: 3,
    title: "Neurology",
    description:
      "Explore our wide range of medical specialties, led by...",
    image: "/static/images/service_three.png",
  },
  {
    id: 4,
    title: "Cancer Care Centre",
    description:
      "Explore our wide range of medical specialties, led by...",
    image: "/static/images/service_four.png",
  },
];

export default function Services() {
  return (
    <section className="py-12 md:py-16 lg:py-20 xl:py-[80px]">
      <Container>
        <div>
          {/* Service heading */}
          <div className="text-center mb-8 md:mb-10 lg:mb-12">
            <h2 className="text-heading-primary text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4 px-4">
              I'm Ready to You at Best{" "}
              <span className="text-primary border-b-2 border-primary">
                Services
              </span>
            </h2>
            <p className="max-w-full sm:max-w-2xl md:max-w-xl mx-auto text-paragraph-secondary text-sm md:text-base px-4">
              Hello! I'm Dr. Lorem Ipsum, a dedicated physician with a
              deep passion for helping people live healthier
            </p>
          </div>

          <div className="flex flex-col-reverse lg:flex-row justify-between gap-8 lg:gap-10 xl:gap-12">
            {/* Service Image */}
            <div className="w-full lg:basis-1/2 order-2 lg:order-1">
              <div className="max-w-md mx-auto lg:max-w-none">
                <Image
                  src="/static/images/services.png"
                  alt="Service Feature Image"
                  height={1000}
                  width={1000}
                  className="w-full lg:w-4/5 mx-auto h-auto"
                  priority
                />
              </div>
            </div>

            {/* Service Cards */}
            <div className="w-full lg:basis-1/2 order-1 lg:order-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5 mb-6 md:mb-8">
                {serviceData.map((service) => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </div>
              
              <div className="w-full">
                <Button
                  asChild
                  size="lg"
                  className="w-full h-12 md:h-14 px-6 md:px-8 text-sm md:text-base"
                >
                  <Link
                    href="/services"
                    className="flex items-center justify-center gap-2"
                  >
                    <span>See All Services</span>
                    <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}