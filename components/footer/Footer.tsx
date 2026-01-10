import Container from "../reusable/Container";
import FooterNavigation from "./FooterNavigationArea";
import FooterNewsLetter from "./FooterNewsLetter";
import FooterBottom from "./FooterBottom";

export default function Footer() {
  return (
    <footer className="py-10 md:py-16 lg:py-[80px] bg-white">
      <Container>
        {/* Footer navigation area */}
        <FooterNavigation />

        {/* Footer newsletter area */}
        <FooterNewsLetter />

        {/* Footer bottom area */}
        <FooterBottom />
      </Container>
    </footer>
  );
}
