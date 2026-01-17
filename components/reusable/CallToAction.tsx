import Container from "./Container";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function CallToAction() {
  return (
    <section
      className="py-16 md:py-20 lg:py-[100px] w-full relative z-1"
      style={{
        background: `url("/static/images/callToAction.png")`,
        backgroundSize: "cover",
        backgroundPosition: "center center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/60 -z-1"></div>

      <Container>
        <div className="mx-auto text-center text-white px-4 sm:px-6">
          {/* Heading */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight md:leading-snug max-w-[52rem] mx-auto">
            Always I offer the best services for success!
          </h2>

          {/* Description */}
          <p className="my-5 md:my-6 font-normal text-sm sm:text-base md:text-lg text-white/90 leading-relaxed max-w-xl mx-auto">
            Hello! I'm Dr. Lorem Ipsum, a dedicated physician with a
            deep passion for helping people live healthier
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5 mx-auto justify-center mt-6 md:mt-8">
            <Button
              asChild
              size="lg"
              className="w-full sm:w-auto h-12 md:h-14 px-6 md:px-8 text-sm md:text-base"
            >
              <Link
                href="/appointment/online"
                className="flex items-center justify-center gap-2"
              >
                <span>Online Consultancy</span>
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
                href="/appointment/offline"
                className="flex items-center justify-center gap-2"
              >
                <span>Book an appointment</span>
                <ArrowRight className="w-4 h-4 md:w-5 md:h-5" />
              </Link>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
