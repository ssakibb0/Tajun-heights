import { MapPin, Train, School, ShoppingBag, Hospital } from "lucide-react";

const Location = () => {
  const nearbyPlaces = [
    {
      icon: Train,
      title: "Railway Station",
      description: "2 km from nearest railway station",
    },
    {
      icon: School,
      title: "Educational Institutions",
      description: "Top schools & colleges nearby",
    },
    {
      icon: ShoppingBag,
      title: "Shopping Centers",
      description: "Major malls & markets in vicinity",
    },
    {
      icon: Hospital,
      title: "Healthcare",
      description: "Reputed hospitals within reach",
    },
  ];

  return (
    <section id="location" className="py-16 md:py-24 bg-primary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold mb-4 text-foreground">
            Prime <span className="text-gold">Location</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-gold to-gold-light mx-auto mb-8" />
          <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto font-inter">
            Strategically located in Koliwada with excellent connectivity to all major areas
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
          <div className="space-y-6 animate-slide-in-left">
            <div className="flex items-start space-x-3 mb-6">
              <MapPin className="text-gold flex-shrink-0 mt-1" size={28} />
              <div>
                <h3 className="text-2xl font-playfair font-semibold text-foreground mb-2">
                  Koliwada, Mumbai
                </h3>
                <p className="text-foreground/70 font-inter">
                  A well-connected locality offering the perfect blend of urban convenience and peaceful living
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {nearbyPlaces.map((place, index) => (
                <div
                  key={index}
                  className="bg-card p-6 rounded-lg hover:shadow-gold transition-all duration-300"
                >
                  <place.icon className="text-gold mb-3" size={24} />
                  <h4 className="font-playfair font-semibold text-foreground mb-2">
                    {place.title}
                  </h4>
                  <p className="text-sm text-foreground/70 font-inter">{place.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="animate-slide-in-right">
            <div className="bg-card rounded-lg shadow-elegant p-4 h-[500px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30169.14848456089!2d72.8428!3d18.9894!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7ce7c3e8b3b3b%3A0x3b3b3b3b3b3b3b3b!2sKoliwada%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: "0.5rem" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Tajun Heights Location Map"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
