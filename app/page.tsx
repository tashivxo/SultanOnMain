import Hero from "@/components/sections/Hero";
import Buffet from "@/components/sections/Buffet";
import Menu from "@/components/sections/Menu";
import Gallery from "@/components/sections/Gallery";
import Visit from "@/components/sections/Visit";
import Booking from "@/components/sections/Booking";
import Footer from "@/components/sections/Footer";
import IslamicDivider from "@/components/ui/IslamicDivider";

export default function Home() {
  return (
    <>
      <Hero />
      <IslamicDivider />
      <Buffet />
      <IslamicDivider />
      <Menu />
      <IslamicDivider />
      <Gallery />
      <IslamicDivider />
      <Visit />
      <IslamicDivider />
      <Booking />
      <Footer />
    </>
  );
}
