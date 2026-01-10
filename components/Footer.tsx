import Container from "./Container";
import FooterNavigation from "./FooterTopArea";
import FooterNewsLetter from "./FooterNewsLetter";
import FooterBottom from './FooterBottom';




export default function Footer() {
  return (
    <footer className="py-[70px] bg-white">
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
