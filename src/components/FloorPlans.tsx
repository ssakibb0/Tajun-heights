import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import floorPlanImage from "@/assets/floor-plan.jpg";

const FloorPlans = () => {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.05 });

  return (
    <section id="floor-plans" className="py-16 md:py-24 bg-primary" ref={ref}>
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'}`}>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold mb-4 text-foreground">
            Floor <span className="text-gold">Plans</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-gold to-gold-light mx-auto mb-8" />
          <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto font-inter">
            Explore our thoughtfully designed 1BHK apartments with optimal space utilization
          </p>
        </div>

        <div className={`max-w-5xl mx-auto transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'}`}>
          <div className="bg-card rounded-lg shadow-elegant p-6 md:p-8 hover:shadow-gold transition-all duration-500">
            <div className="mb-6">
              <h3 className="text-2xl md:text-3xl font-playfair font-semibold text-foreground mb-2">
                Typical Floor Plan
              </h3>
              <p className="text-gold font-inter font-medium">
                Flat No. 1, 2, 3, 4 & 5 - 1BHK | RERA Carpet Area: 29.56 Sq.Mt
              </p>
            </div>

            <div className="bg-background/50 rounded-lg p-4 mb-6">
              <img
                src={floorPlanImage}
                alt="Tajun Heights Floor Plan - 1BHK Layout"
                className="w-full h-auto rounded"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-3">
                <h4 className="font-playfair font-semibold text-lg text-foreground mb-3">
                  Room Dimensions
                </h4>
                <div className="space-y-2 text-foreground/70 font-inter">
                  <p>• Living Room: 2.60 x 4.94 m</p>
                  <p>• Bedroom: 2.92 x 2.40 m</p>
                  <p>• Bathroom: 1.20 x 1.80 m</p>
                  <p>• Passage: 1.50 m wide</p>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="font-playfair font-semibold text-lg text-foreground mb-3">
                  Key Features
                </h4>
                <div className="space-y-2 text-foreground/70 font-inter">
                  <p>• Living Alcove for additional space</p>
                  <p>• Optimized storage solutions</p>
                  <p>• Natural light & ventilation</p>
                  <p>• Modern bathroom fixtures</p>
                </div>
              </div>
            </div>

            <div className="flex justify-center">
              <Button className="bg-gradient-to-r from-gold to-gold-light text-accent-foreground hover:shadow-[0_0_30px_rgba(234,179,8,0.6)] hover:scale-105 transition-all duration-300 group">
                <Download className="mr-2 group-hover:animate-bounce" size={20} />
                Download Floor Plan
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FloorPlans;
