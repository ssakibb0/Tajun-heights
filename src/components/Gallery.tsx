import { useState } from "react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import building1 from "@/assets/building-1.jpg";
import building2 from "@/assets/building-2.jpg";
import axonometric from "@/assets/axonometric.jpg";
import hero2 from "@/assets/hero-2.jpg";

const Gallery = () => {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.05 });
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = [
    { src: building1, alt: "Tajun Heights Exterior View" },
    { src: building2, alt: "Tajun Heights Building Architecture" },
    { src: axonometric, alt: "Axonometric View of Tajun Heights" },
    { src: hero2, alt: "Tajun Heights Residential Complex" },
  ];

  return (
    <section id="gallery" className="py-16 md:py-24 bg-gradient-to-b from-background to-primary" ref={ref}>
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'}`}>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold mb-4 text-foreground">
            Project <span className="text-gold">Gallery</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-gold to-gold-light mx-auto mb-8" />
          <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto font-inter">
            Explore the architectural excellence and design brilliance of Tajun Heights
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-lg cursor-pointer hover:shadow-gold hover:-translate-y-2 transition-all duration-700 ${
                isVisible ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-90 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
              onClick={() => setSelectedImage(image.src)}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover transform group-hover:scale-125 group-hover:rotate-2 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end p-4">
                <p className="text-foreground font-inter text-sm transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{image.alt}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedImage && (
          <div
            className="fixed inset-0 bg-background/95 z-50 flex items-center justify-center p-4 animate-fade-in"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-4 right-4 text-foreground hover:text-gold text-4xl font-light"
              onClick={() => setSelectedImage(null)}
            >
              ×
            </button>
            <img
              src={selectedImage}
              alt="Gallery view"
              className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-elegant"
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;
