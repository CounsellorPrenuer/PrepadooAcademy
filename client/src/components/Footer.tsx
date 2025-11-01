import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook, Twitter } from "lucide-react";
import logoImage from "@assets/Screenshot 2025-11-01 204805_1762015240963.png";

export function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Column 1: Logo & Tagline */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img 
                src={logoImage} 
                alt="Prepadoo Academy Logo" 
                className="h-12 w-auto object-contain"
              />
              <div className="font-serif text-xl font-bold text-gradient-orange-purple">
                Prepadoo Academy
              </div>
            </div>
            <p className="text-sm text-muted-foreground font-medium mb-5 leading-relaxed">
              Empowering students through guidance, clarity & future-ready preparation.
            </p>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" className="hover-elevate" data-testid="social-linkedin">
                <Linkedin className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover-elevate" data-testid="social-instagram">
                <Instagram className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover-elevate" data-testid="social-facebook">
                <Facebook className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover-elevate" data-testid="social-twitter">
                <Twitter className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[
                { label: "Services", path: "/services" },
                { label: "About", path: "/about" },
                { label: "Blog", path: "/blog" },
                { label: "Contact", path: "/contact" },
              ].map((link) => (
                <li key={link.path}>
                  <Link href={link.path} data-testid={`footer-link-${link.label.toLowerCase()}`}>
                    <span className="text-sm text-muted-foreground font-medium hover:text-primary transition-colors cursor-pointer">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-sm text-muted-foreground font-medium">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                <span>admin@prepadooacademy.com</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground font-medium">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground font-medium">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-primary" />
                <span>Available Worldwide Online</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div>
            <h3 className="font-bold text-foreground mb-4">Stay Updated</h3>
            <p className="text-sm text-muted-foreground font-medium mb-3">
              Subscribe to our newsletter for the latest updates.
            </p>
            <div className="flex gap-2">
              <Input 
                type="email" 
                placeholder="Your email" 
                className="text-sm"
                data-testid="input-newsletter-email"
              />
              <Button size="sm" data-testid="button-subscribe">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground font-medium text-center md:text-left">
            Prepadoo Academy © 2025 | All Rights Reserved
          </p>
          <div className="flex gap-4 text-sm text-muted-foreground font-medium">
            <button className="hover:text-primary transition-colors" data-testid="link-privacy">
              Privacy Policy
            </button>
            <button className="hover:text-primary transition-colors" data-testid="link-terms">
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
