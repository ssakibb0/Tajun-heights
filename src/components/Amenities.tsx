import {
  Sparkles,
  Shield,
  Zap,
  Car,
  DoorOpen,
  Paintbrush,
  Radio,
  Building,
} from "lucide-react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

const Amenities = () => {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.05 });

  const amenities = [
    {
      icon: Paintbrush,
      title: "Designer Tiles",
      description: "Premium ceramic tiles for toilets & washrooms",
    },
    {
      icon: Sparkles,
      title: "Vitrified Tiles",
      description: "High-quality vitrified tiles throughout",
    },
    {
      icon: Shield,
      title: "Earthquake Resistant",
      description: "RCC structure built to the highest safety standards",
    },
    {
      icon: Zap,
      title: "High-Speed Lift",
      description: "ISI brand automatic lift for convenience",
    },
    {
      icon: Building,
      title: "Entrance Lobby",
      description: "Elegant entrance lobby with modern design",
    },
    {
      icon: Sparkles,
      title: "Kitchen Platform",
      description: "Glazed tiles above kitchen platform",
    },
    {
      icon: DoorOpen,
      title: "Teak Wood Doors",
      description: "Premium quality teak wood doors",
    },
    {
      icon: Radio,
      title: "Concealed Wiring",
      description: "Polycab wires with modular switches",
    },
    {
      icon: Car,
      title: "Mechanical Parking",
      description: "Secure mechanical car parking system",
    },
  ];

  return (
    <section id="amenities" className="py-16 md:py-24 bg-gradient-to-b from-primary to-background" ref={ref}>
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'}`}>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold mb-4 text-foreground">
            World-Class <span className="text-gold">Amenities</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-gold to-gold-light mx-auto mb-8" />
          <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto font-inter">
            Experience luxury living with premium amenities designed for your comfort and convenience
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {amenities.map((amenity, index) => (
            <div
              key={index}
              className={`group bg-card p-8 rounded-lg hover:shadow-gold transition-all duration-700 hover:-translate-y-2 hover:scale-[1.03] ${
                isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-90'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-gold to-gold-light flex items-center justify-center mb-6 group-hover:scale-125 group-hover:rotate-6 transition-all duration-300">
                <amenity.icon className="text-accent-foreground group-hover:scale-110 transition-transform duration-300" size={28} />
              </div>
              <h3 className="text-xl font-playfair font-semibold mb-3 text-foreground group-hover:text-gold transition-colors duration-300">
                {amenity.title}
              </h3>
              <p className="text-foreground/70 font-inter">{amenity.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Amenities;
