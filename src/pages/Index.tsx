import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Overview from "@/components/Overview";
import FloorPlans from "@/components/FloorPlans";
import Amenities from "@/components/Amenities";
import Location from "@/components/Location";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <Overview />
      <FloorPlans />
      <Amenities />
      <Location />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
