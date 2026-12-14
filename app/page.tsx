import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import PlaySection from "@/components/PlaySection";
import WorldSection from "@/components/WorldSection";
import WaitlistSection from "@/components/WaitlistSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <PlaySection />
        <WorldSection />
        <WaitlistSection />
      </main>
      <Footer />
    </>
  );
}
