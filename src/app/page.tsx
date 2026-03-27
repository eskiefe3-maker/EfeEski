import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ChronicleSection from "@/components/ChronicleSection";
import BattlesSection from "@/components/BattlesSection";
import AbilitiesSection from "@/components/AbilitiesSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-primary">
      <Navbar />
      <HeroSection />
      <ChronicleSection />
      <BattlesSection />
      <AbilitiesSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
