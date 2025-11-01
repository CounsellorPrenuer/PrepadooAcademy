import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X, GraduationCap } from "lucide-react";
import logoImage from "@assets/Screenshot 2025-11-01 204805_1762015240963.png";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "About", path: "/about" },
    { label: "Services", path: "/services" },
    { label: "Workshops", path: "/workshops" },
    { label: "Admissions & SAT", path: "/admissions" },
    { label: "Testimonials", path: "/testimonials" },
    { label: "Blog", path: "/blog" },
    { label: "Contact", path: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" data-testid="link-home">
            <div className="flex items-center gap-3 hover-elevate cursor-pointer p-2 -ml-2 rounded-md transition-all">
              <img 
                src={logoImage} 
                alt="Prepadoo Academy Logo" 
                className="h-[42px] w-auto object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  const fallback = e.currentTarget.nextElementSibling;
                  if (fallback) fallback.classList.remove('hidden');
                }}
              />
              <div className="hidden font-serif text-xl font-bold text-gradient-orange-purple">
                Prepadoo Academy
              </div>
              <div>
                <div className="font-serif text-xl font-bold text-gradient-orange-purple">
                  Prepadoo Academy
                </div>
                <div className="text-xs text-muted-foreground -mt-1">
                  Your Journey, Our Guidance
                </div>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link key={link.path} href={link.path} data-testid={`link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}>
                <Button
                  variant="ghost"
                  size="sm"
                  className={`${
                    location === link.path
                      ? "text-primary font-medium"
                      : "text-foreground"
                  }`}
                >
                  {link.label}
                </Button>
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-3">
            <Link href="/student/login" data-testid="link-student-portal">
              <Button variant="outline" size="sm">
                <GraduationCap className="h-4 w-4 mr-2" />
                Student Portal
              </Button>
            </Link>
            <Link href="/payment" data-testid="link-enroll">
              <Button variant="default" className="bg-primary hover-elevate">
                Enroll Now
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-4 border-t">
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link key={link.path} href={link.path} data-testid={`mobile-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}>
                  <Button
                    variant="ghost"
                    className={`w-full justify-start ${
                      location === link.path
                        ? "bg-accent text-accent-foreground"
                        : ""
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Button>
                </Link>
              ))}
              <Link href="/student/login" data-testid="mobile-link-student-portal">
                <Button
                  variant="outline"
                  className="w-full mt-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <GraduationCap className="h-4 w-4 mr-2" />
                  Student Portal
                </Button>
              </Link>
              <Link href="/payment" data-testid="mobile-link-enroll">
                <Button
                  className="w-full mt-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Enroll Now
                </Button>
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
