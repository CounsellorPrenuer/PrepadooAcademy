import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, BookOpen, FileEdit, Briefcase, GraduationCap, Users, TrendingUp, Award, UserCircle } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { HomepageContent, Service } from "@shared/schema";
import { useState } from "react";
import mentorImage from "@assets/Screenshot 2025-11-01 204735_1762015254427.png";

export default function Home() {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const { data: homepage, isLoading: homepageLoading } = useQuery<HomepageContent>({
    queryKey: ["/api/homepage"],
  });

  const { data: services, isLoading: servicesLoading } = useQuery<Service[]>({
    queryKey: ["/api/services"],
  });

  const featuredServices = services?.filter(s => s.featured).slice(0, 3) || [];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
        {/* Background Gradient Mesh */}
        <div className="absolute inset-0 gradient-mesh opacity-40" />
        
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Content */}
            <div className="space-y-6">
              <Badge variant="secondary" className="text-sm font-medium">
                <Award className="w-3 h-3 mr-1" />
                {homepageLoading ? "Loading..." : `${homepage?.statsStudentsMentored || 1000}+ Students Mentored`}
              </Badge>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                <span className="text-gradient-orange-purple font-serif">
                  {homepageLoading ? "Your Journey," : homepage?.heroTitle || "Your Journey,"}
                </span>
                <br />
                <span className="text-foreground">
                  {homepageLoading ? "Our Guidance" : homepage?.heroSubtitle || "Our Guidance"}
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl">
                {homepageLoading 
                  ? "Expert SAT coaching, admissions guidance, and career mentorship to help you achieve your academic and professional dreams."
                  : homepage?.heroDescription || "Expert SAT coaching, admissions guidance, and career mentorship to help you achieve your academic and professional dreams."
                }
              </p>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/contact" data-testid="button-get-started">
                  <Button size="lg" className="group hover-elevate w-full sm:w-auto">
                    Get Started Today
                    <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
                <Link href="/services" data-testid="button-explore-services">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto hover-elevate">
                    Explore Services
                  </Button>
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-3 gap-6 pt-6">
                <div>
                  <div className="text-3xl font-bold text-primary" data-testid="stat-students">
                    {homepageLoading ? "1000+" : `${homepage?.statsStudentsMentored || 1000}+`}
                  </div>
                  <div className="text-sm text-muted-foreground">Students Mentored</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary" data-testid="stat-success">
                    {homepageLoading ? "95%" : `${homepage?.statsSuccessRate || 95}%`}
                  </div>
                  <div className="text-sm text-muted-foreground">Success Rate</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary" data-testid="stat-experience">
                    {homepageLoading ? "10+" : `${homepage?.statsYearsExperience || 10}+`}
                  </div>
                  <div className="text-sm text-muted-foreground">Years Experience</div>
                </div>
              </div>
            </div>

            {/* Right: Image */}
            <div className="relative flex justify-center lg:justify-end">
              <div className="relative flex flex-col items-center mt-6 lg:mt-0">
                <div className={`relative w-[165px] h-[165px] rounded-full shadow-md border-2 border-purple-300 overflow-hidden transition-opacity duration-500 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}>
                  {!imageError ? (
                    <img
                      src={mentorImage}
                      alt="Raghuveer Pasapula - Education Mentor"
                      className="w-full h-full object-cover object-[center_20%]"
                      data-testid="img-mentor"
                      onLoad={() => setImageLoaded(true)}
                      onError={() => {
                        setImageError(true);
                        setImageLoaded(true);
                      }}
                    />
                  ) : (
                    <div className="w-full h-full bg-accent flex items-center justify-center">
                      <UserCircle className="w-24 h-24 text-muted-foreground" />
                    </div>
                  )}
                </div>
                {/* Floating Badge */}
                <div className="mt-6 bg-card border shadow-lg rounded-xl p-4 hover-elevate">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <GraduationCap className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm">Raghuveer Pasapula</div>
                      <div className="text-xs text-muted-foreground">Founder & Mentor</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services Section */}
      <section className="py-20 bg-card/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our <span className="text-gradient-orange-purple font-serif">Services</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive guidance to help you achieve your academic and career goals
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesLoading ? (
              // Loading skeletons
              [1, 2, 3].map((i) => (
                <Card key={i} className="hover-elevate cursor-pointer transition-all">
                  <CardContent className="p-6 space-y-4">
                    <div className="w-12 h-12 rounded-lg bg-muted animate-pulse" />
                    <div className="h-6 bg-muted rounded animate-pulse" />
                    <div className="h-16 bg-muted rounded animate-pulse" />
                  </CardContent>
                </Card>
              ))
            ) : featuredServices.length > 0 ? (
              featuredServices.map((service) => {
                const IconComponent = getIconComponent(service.icon);
                return (
                  <Link key={service.id} href="/services" data-testid={`service-card-${service.id}`}>
                    <Card className="hover-elevate cursor-pointer transition-all h-full">
                      <CardContent className="p-6 space-y-4">
                        <div className="w-12 h-12 rounded-lg gradient-orange-purple flex items-center justify-center">
                          <IconComponent className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="text-xl font-semibold">{service.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {service.description}
                        </p>
                        <div className="flex items-center text-primary font-medium text-sm pt-2">
                          Learn More <ArrowRight className="ml-1 w-4 h-4" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                );
              })
            ) : (
              <div className="col-span-full text-center py-12 text-muted-foreground">
                No services available yet
              </div>
            )}
          </div>

          <div className="text-center mt-8">
            <Link href="/services" data-testid="link-view-all-services">
              <Button variant="outline" size="lg" className="hover-elevate">
                View All Services
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose <span className="text-gradient-orange-purple font-serif">Prepadoo Academy</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We prepare students not just for tests, but for their future
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Users,
                title: "Personalized Mentoring",
                description: "One-on-one guidance tailored to your unique goals and aspirations"
              },
              {
                icon: TrendingUp,
                title: "Proven Track Record",
                description: "Thousands of successful admissions to top universities worldwide"
              },
              {
                icon: BookOpen,
                title: "Comprehensive Curriculum",
                description: "SAT, essay writing, resume building, and career planning"
              },
              {
                icon: Award,
                title: "Expert Guidance",
                description: "Learn from experienced educators with deep industry knowledge"
              }
            ].map((item, idx) => (
              <Card key={idx} className="hover-elevate transition-all" data-testid={`benefit-card-${idx}`}>
                <CardContent className="p-6 space-y-3 text-center">
                  <div className="w-14 h-14 rounded-full bg-accent mx-auto flex items-center justify-center">
                    <item.icon className="w-7 h-7 text-accent-foreground" />
                  </div>
                  <h3 className="font-semibold text-lg">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-orange-purple">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-lg text-white/90 mb-8">
            Join thousands of students who have achieved their dreams with our guidance
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" data-testid="cta-contact">
              <Button size="lg" variant="secondary" className="hover-elevate">
                Get in Touch
              </Button>
            </Link>
            <Link href="/payment" data-testid="cta-enroll">
              <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/30 hover:bg-white/20 backdrop-blur-sm">
                Enroll Now
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function getIconComponent(iconName: string) {
  const icons: Record<string, any> = {
    BookOpen,
    FileEdit,
    Briefcase,
    GraduationCap,
    Users,
    Award,
    TrendingUp,
  };
  return icons[iconName] || BookOpen;
}
