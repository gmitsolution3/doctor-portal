import About from "@/components/home/About";
import Banner from "@/components/home/Banner";
import AboutDetail from "@/components/home/AboutDetail";
import Services from '@/components/home/Services';

export default function Home() {
  return (
    <main>
      <Banner />
      <About />
      <AboutDetail />
      <Services />
    </main>
  );
}
