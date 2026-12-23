import About from "@/components/home/About";
import Banner from "@/components/home/Banner";
import AboutDetail from "@/components/home/AboutDetail";
import Services from "@/components/home/Services";
import Location from "@/components/home/Location";
import Stepper from '@/components/home/Stepper';
import Blog from '@/components/home/Blog';

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <main>
      <Banner />
      <About />
      <AboutDetail />
      <Services />
      <Location />
      <Stepper />
      <Blog />
    </main>
  );
}
