import { ArrowRight } from "lucide-react";
import NewsLetter from "./NewsLetter";

export default function FooterNewsLetter() {
  return (
    <div className="flex items-center justify-between border-t-2 border-b-2 border-[#8E8E8E40] py-8 mt-10">
      <div className="basis-1/2">
        <h3 className="flex items-center gap-x-3 text-xl font-semibold text-heading-primary mb-5">
          Subscribe to News Letter{" "}
          <span>
            <ArrowRight />
          </span>
        </h3>

        <NewsLetter />
      </div>

      <div>
        <h2 className="text-paragraph">
          {" "}
          &copy; {new Date().getFullYear()}. All Right Reserve to
          Doctor portal.
        </h2>
      </div>
    </div>
  );
}
