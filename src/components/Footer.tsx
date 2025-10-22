import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Youtube, href: "#", label: "YouTube" },
  ];

  const quickLinks = [
    { name: "Home", href: "#hero" },
    { name: "Overview", href: "#overview" },
    { name: "Floor Plans", href: "#floor-plans" },
    { name: "Amenities", href: "#amenities" },
    { name: "Location", href: "#location" },
    { name: "Gallery", href: "#gallery" },
  ];

  return (
    <footer className="bg-background border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-3xl font-playfair font-bold text-gold mb-4">Tajun Heights</h3>
            <p className="text-foreground/70 font-inter mb-4">
              Find beautiful spaces you'll call home. Experience luxury living in the heart of Mumbai.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-card flex items-center justify-center hover:bg-gold hover:text-accent-foreground transition-colors duration-300"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-playfair font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2 font-inter">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-foreground/70 hover:text-gold transition-colors duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-playfair font-semibold text-foreground mb-4">Contact Info</h4>
            <ul className="space-y-2 text-foreground/70 font-inter">
              <li>Koliwada, Mumbai, Maharashtra</li>
              <li>Phone: +91 98765 43210</li>
              <li>Email: info@tajunheights.com</li>
              <li>Mon-Sat: 10:00 AM - 7:00 PM</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-8 text-center">
          <p className="text-foreground/60 font-inter text-sm">
            © {currentYear} Tajun Heights. All rights reserved. | RERA Registration No: [XXXXX]
          </p>
          <p className="text-foreground/50 font-inter text-xs mt-2">
            Disclaimer: This website is for informational purposes only. All images and renders are for representation purposes only.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
