import Container from "./Container";
import FooterTopArea from "./FooterTopArea";
import { ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-[70px] bg-white">
      <Container>
        {/* Footer top area */}
        <FooterTopArea />

        {/* Footer newsletter area */}
        <div className="flex">
          <div>
            <h3 className="flex gap-x-3">
              Subscribe to News Letter{" "}
              <span>
                <ArrowRight />
              </span>
            </h3>
          </div>
        </div>

        {/* Footer bottom area */}
        <div></div>
      </Container>
    </footer>
  );
}
