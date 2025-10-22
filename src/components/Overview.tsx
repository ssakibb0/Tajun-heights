import { Building2, Home, Shield } from "lucide-react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import buildingImage from "@/assets/building-1.jpg";

const Overview = () => {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.05 });

  const features = [
    {
      icon: Home,
      title: "Premium Living",
      description: "Spacious 1BHK apartments with modern design and thoughtful layouts",
    },
    {
      icon: Shield,
      title: "Earthquake Resistant",
      description: "RCC structure ensuring safety and durability for generations",
    },
    {
      icon: Building2,
      title: "Prime Location",
      description: "Located in Koliwada with excellent connectivity and amenities",
    },
  ];

  return (
    <section id="overview" className="py-16 md:py-24 bg-gradient-to-b from-background to-primary" ref={ref}>
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'}`}>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold mb-4 text-foreground">
            Welcome to <span className="text-gold">Tajun Heights</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-gold to-gold-light mx-auto mb-8" />
          <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto font-inter">
            Experience luxury living at its finest. Tajun Heights offers meticulously designed 1BHK apartments
            that combine elegance, comfort, and modern amenities to create your perfect home.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="animate-slide-in-left">
            <img
              src={buildingImage}
              alt="Tajun Heights Building Exterior"
              className="rounded-lg shadow-elegant w-full h-auto"
            />
          </div>

          <div className="space-y-8 animate-slide-in-right">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex items-start space-x-4 p-6 bg-card rounded-lg hover:shadow-gold hover:-translate-y-1 hover:scale-[1.02] transition-all duration-300 group animate-fade-in opacity-0"
                style={{ animationDelay: `${index * 0.15}s`, animationFillMode: 'forwards' }}
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold to-gold-light flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-all duration-300">
                    <feature.icon className="text-accent-foreground" size={24} />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-playfair font-semibold mb-2 text-foreground group-hover:text-gold transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-foreground/70 font-inter">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-card p-8 rounded-lg text-center hover:shadow-gold hover:-translate-y-2 hover:scale-105 transition-all duration-300 group animate-fade-in-up opacity-0 [animation-delay:0.1s] [animation-fill-mode:forwards]">
            <p className="text-4xl md:text-5xl font-playfair font-bold text-gold mb-2 group-hover:scale-110 transition-transform duration-300">29.56</p>
            <p className="text-foreground/70 font-inter">Sq.Mt Carpet Area</p>
          </div>
          <div className="bg-card p-8 rounded-lg text-center hover:shadow-gold hover:-translate-y-2 hover:scale-105 transition-all duration-300 group animate-fade-in-up opacity-0 [animation-delay:0.3s] [animation-fill-mode:forwards]">
            <p className="text-4xl md:text-5xl font-playfair font-bold text-gold mb-2 group-hover:scale-110 transition-transform duration-300">1 BHK</p>
            <p className="text-foreground/70 font-inter">Spacious Apartments</p>
          </div>
          <div className="bg-card p-8 rounded-lg text-center hover:shadow-gold hover:-translate-y-2 hover:scale-105 transition-all duration-300 group animate-fade-in-up opacity-0 [animation-delay:0.5s] [animation-fill-mode:forwards]">
            <p className="text-4xl md:text-5xl font-playfair font-bold text-gold mb-2 group-hover:scale-110 transition-transform duration-300">100%</p>
            <p className="text-foreground/70 font-inter">RERA Approved</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Overview;
