import { useState } from "react";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

const Contact = () => {
  const { toast } = useToast();
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.05 });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.phone) {
      toast({
        title: "Required fields missing",
        description: "Please fill in your name and phone number.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Enquiry Submitted!",
      description: "Thank you for your interest. Our team will contact you soon.",
    });

    // Reset form
    setFormData({ name: "", email: "", phone: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Call Us",
      content: "+91 98765 43210",
      link: "tel:+919876543210",
    },
    {
      icon: Mail,
      title: "Email Us",
      content: "info@tajunheights.com",
      link: "mailto:info@tajunheights.com",
    },
    {
      icon: MapPin,
      title: "Visit Us",
      content: "Koliwada, Mumbai, Maharashtra",
      link: "#location",
    },
  ];

  return (
    <section id="contact" className="py-16 md:py-24 bg-primary" ref={ref}>
      <div className="container mx-auto px-4">
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-10 scale-95'}`}>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-playfair font-bold mb-4 text-foreground">
            Get in <span className="text-gold">Touch</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-gold to-gold-light mx-auto mb-8" />
          <p className="text-lg md:text-xl text-foreground/80 max-w-3xl mx-auto font-inter">
            Ready to find your dream home? Contact us today for site visits and more information
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className={`space-y-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            {contactInfo.map((info, index) => (
              <a
                key={index}
                href={info.link}
                className="flex items-start space-x-4 p-6 bg-card rounded-lg hover:shadow-gold transition-all duration-300 group"
              >
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-gold to-gold-light flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <info.icon className="text-accent-foreground" size={24} />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-playfair font-semibold mb-2 text-foreground">
                    {info.title}
                  </h3>
                  <p className="text-foreground/70 font-inter">{info.content}</p>
                </div>
              </a>
            ))}

            <div className="bg-card p-8 rounded-lg">
              <h3 className="text-2xl font-playfair font-semibold mb-4 text-foreground">
                Office Hours
              </h3>
              <div className="space-y-2 text-foreground/70 font-inter">
                <p>Monday - Saturday: 10:00 AM - 7:00 PM</p>
                <p>Sunday: 10:00 AM - 5:00 PM</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <form onSubmit={handleSubmit} className="bg-card p-8 rounded-lg shadow-elegant hover:shadow-gold space-y-6 transition-all duration-500">
              <div>
                <label htmlFor="name" className="block text-sm font-inter font-medium text-foreground mb-2">
                  Full Name *
                </label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                  className="bg-background border-border text-foreground"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-inter font-medium text-foreground mb-2">
                  Phone Number *
                </label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  required
                  className="bg-background border-border text-foreground"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-inter font-medium text-foreground mb-2">
                  Email Address
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="bg-background border-border text-foreground"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-inter font-medium text-foreground mb-2">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="I'm interested in knowing more about Tajun Heights..."
                  rows={4}
                  className="bg-background border-border text-foreground"
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-gold to-gold-light text-accent-foreground hover:shadow-[0_0_30px_rgba(234,179,8,0.6)] hover:scale-105 transition-all duration-300 group"
                size="lg"
              >
                <Send className="mr-2 group-hover:translate-x-1 transition-transform duration-300" size={20} />
                Send Enquiry
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
