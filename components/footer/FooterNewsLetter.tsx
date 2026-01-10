import { ArrowRight } from "lucide-react";
import NewsLetter from "./NewsLetter";

export default function FooterNewsLetter() {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 md:gap-4 border-t-2 border-b-2 border-[#8E8E8E40] py-6 md:py-8 mt-8 md:mt-10">
      {/* Newsletter Subscription Section */}
      <div className="md:basis-1/2">
        <h3 className="flex items-center gap-x-2 md:gap-x-3 text-lg md:text-xl font-semibold text-heading-primary mb-4 md:mb-5">
          Subscribe to News Letter{" "}
          <span className="hidden sm:inline">
            <ArrowRight size={20} />
          </span>
        </h3>

        <NewsLetter />
      </div>

      {/* Copyright Section */}
      <div className="md:text-right">
        <h2 className="text-paragraph-secondary text-sm md:text-base">
          &copy; {new Date().getFullYear()}. All Rights Reserved to
          Doctor Portal.
        </h2>
      </div>
    </div>
  );
}
