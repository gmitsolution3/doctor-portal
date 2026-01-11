import Container from "../reusable/Container";
import Image from "next/image";
import { Button } from "../ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Services() {
  return (
    <section className="py-[80px]">
      <Container>
        <div>
          {/* Service heading */}
          <div className="text-center mb-10">
            <h2 className="text-heading-primary text-2xl sm:text-3xl md:text-4xl font-bold mb-2 md:mb-3">
              I'm Ready to You at Best{" "}
              <span className="text-primary border-b-2 border-primary">
                Services
              </span>
            </h2>
            <p className="max-w-1/3 mx-auto text-paragraph-secondary">
              Hello! I'm Dr. Lorem Ipsum, a dedicated physician with a
              deep passion for helping people live healthier
            </p>
          </div>

          <div className="flex items-center justify-between">
            {/* Service Image */}
            <div className="basis-1/2">
              <Image
                src="/static/images/services.png"
                alt="Service Feature Image"
                height={1000}
                width={1000}
                className="w-4/5"
              />
            </div>

            {/* Service Card */}
            <div className="basis-1/2">
              <div className="grid grid-cols-2">
                <div>card</div>
                <div>card</div>
                <div>card</div>
                <div>card</div>
              </div>
              <div className="w-full">
                <Button
                  asChild
                  size="lg"
                  className="!w-full h-12 px-6 md:px-8 text-sm md:text-base"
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
