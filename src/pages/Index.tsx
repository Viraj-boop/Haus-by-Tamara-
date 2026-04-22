import Navbar from "@/components/sections/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import CollectionSection from "@/components/sections/CollectionSection";
import CraftsmanshipSection from "@/components/sections/CraftsmanshipSection";
import FounderSection from "@/components/sections/FounderSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import BookingSection from "@/components/sections/BookingSection";
import VIPSection from "@/components/sections/VIPSection";
import Footer from "@/components/sections/Footer";
import WhatsAppButton from "@/components/sections/WhatsAppButton";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <CollectionSection />
      <CraftsmanshipSection />
      <FounderSection />
      <TestimonialsSection />
      <BookingSection />
      <VIPSection />
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Index;
