import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage1 from "@/assets/hero-1.jpg";
import building1 from "@/assets/building-1.jpg";
import building2 from "@/assets/building-2.jpg";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      {/* Background Image with Parallax Effect */}
      <div className="absolute inset-0">
        <img
          src={heroImage1}
          alt="Tajun Heights - Luxury Residential Property"
          className="w-full h-full object-cover opacity-40 animate-scale-in"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
      </div>

      {/* Building Image - Background for mobile, floating for desktop */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Mobile: Single centered background image */}
        <img
          src={building1}
          alt="Building view"
          className="md:hidden absolute inset-0 w-full h-full object-cover opacity-10"
        />
        {/* Desktop: Floating images */}
        <img
          src={building1}
          alt="Building view"
          className="hidden md:block absolute top-20 right-10 w-64 h-80 object-cover rounded-lg opacity-20 animate-float shadow-2xl"
          style={{ animationDelay: '0s' }}
        />
        <img
          src={building2}
          alt="Building view"
          className="hidden md:block absolute bottom-20 left-10 w-72 h-96 object-cover rounded-lg opacity-15 animate-float shadow-2xl"
          style={{ animationDelay: '1s' }}
        />
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center justify-center">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-playfair font-bold mb-6 text-foreground animate-fade-in-up opacity-0 [animation-delay:0.2s] [animation-fill-mode:forwards]">
            TAJUN HEIGHTS
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-gold to-gold-light mx-auto mb-8 animate-scale-in opacity-0 [animation-delay:0.4s] [animation-fill-mode:forwards]" />
          <p className="text-xl md:text-2xl lg:text-3xl font-inter text-foreground/90 mb-4 animate-fade-in opacity-0 [animation-delay:0.6s] [animation-fill-mode:forwards]">
            Find Beautiful Spaces
          </p>
          <p className="text-2xl md:text-3xl lg:text-4xl font-playfair font-semibold text-gold mb-12 animate-fade-in opacity-0 [animation-delay:0.8s] [animation-fill-mode:forwards]">
            You'll Call Home
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up opacity-0 [animation-delay:1s] [animation-fill-mode:forwards]">
            <Button
              onClick={() => scrollToSection("overview")}
              size="lg"
              className="bg-gradient-to-r from-gold to-gold-light text-accent-foreground hover:scale-105 hover:shadow-[0_0_30px_rgba(234,179,8,0.6)] transition-all duration-300 text-lg px-8 py-6"
            >
              Explore Now
            </Button>
            <Button
              onClick={() => scrollToSection("contact")}
              size="lg"
              variant="outline"
              className="border-2 border-gold text-gold hover:bg-gold hover:text-accent-foreground hover:scale-105 transition-all duration-300 text-lg px-8 py-6"
            >
              Schedule a Visit
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={() => scrollToSection("overview")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float flex items-center justify-center"
        aria-label="Scroll to overview"
      >
        <ChevronDown size={40} className="text-gold animate-glow-pulse" />
      </button>
    </section>
  );
};

export default Hero;
