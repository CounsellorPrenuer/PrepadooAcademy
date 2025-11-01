import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { BookOpen, FileEdit, Briefcase, GraduationCap, Users, Award, Target, Rocket } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Service } from "@shared/schema";
import { Link } from "wouter";

export default function Services() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  
  const { data: services, isLoading } = useQuery<Service[]>({
    queryKey: ["/api/services"],
  });

  const sortedServices = services?.sort((a, b) => a.order - b.order) || [];

  return (
    <div className="min-h-screen pt-32 pb-20">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 mb-16">
        <div className="text-center">
          <Badge variant="secondary" className="mb-4">
            <Target className="w-3 h-3 mr-1" />
            Our Services
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Comprehensive <span className="text-gradient-orange-purple font-serif">Guidance</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            From SAT preparation to career mentorship, we offer a complete suite of services designed to help you succeed at every stage of your academic and professional journey.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-6">
        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="hover-elevate">
                <CardContent className="p-6 space-y-4">
                  <div className="w-12 h-12 rounded-lg bg-muted animate-pulse" />
                  <div className="h-6 bg-muted rounded animate-pulse" />
                  <div className="h-20 bg-muted rounded animate-pulse" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : sortedServices.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedServices.map((service) => {
              const IconComponent = getIconComponent(service.icon);
              return (
                <Card
                  key={service.id}
                  className="hover-elevate cursor-pointer transition-all"
                  onClick={() => setSelectedService(service)}
                  data-testid={`service-card-${service.id}`}
                >
                  <CardContent className="p-6 space-y-4">
                    <div className="w-14 h-14 rounded-xl gradient-orange-purple flex items-center justify-center">
                      <IconComponent className="w-7 h-7 text-white" />
                    </div>
                    {service.featured && (
                      <Badge variant="secondary" className="text-xs">
                        Featured
                      </Badge>
                    )}
                    <h3 className="text-xl font-semibold">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                    <Button variant="ghost" className="w-full hover-elevate">
                      Learn More
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-20 h-20 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
              <Rocket className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No Services Yet</h3>
            <p className="text-muted-foreground">
              Services will be available soon. Check back later!
            </p>
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-6 mt-20">
        <Card className="bg-gradient-orange-purple border-0">
          <CardContent className="p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-white/90 mb-6 text-lg">
              Contact us today to discuss which service is right for you
            </p>
            <Link href="/contact" data-testid="cta-contact-us">
              <Button size="lg" variant="secondary" className="hover-elevate">
                Contact Us
              </Button>
            </Link>
          </CardContent>
        </Card>
      </section>

      {/* Service Detail Modal */}
      <Dialog open={!!selectedService} onOpenChange={() => setSelectedService(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto" data-testid="dialog-service-details">
          {selectedService && (
            <>
              <DialogHeader>
                <div className="w-16 h-16 rounded-xl gradient-orange-purple flex items-center justify-center mb-4">
                  {(() => {
                    const IconComponent = getIconComponent(selectedService.icon);
                    return <IconComponent className="w-8 h-8 text-white" />;
                  })()}
                </div>
                <DialogTitle className="text-2xl">{selectedService.title}</DialogTitle>
                <DialogDescription className="text-base pt-2">
                  {selectedService.description}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="prose prose-sm max-w-none">
                  <p className="text-foreground leading-relaxed whitespace-pre-line">
                    {selectedService.fullDescription}
                  </p>
                </div>
                <div className="flex gap-3 pt-4">
                  <Link href="/contact" data-testid="button-inquire">
                    <Button className="hover-elevate">Inquire Now</Button>
                  </Link>
                  <Link href="/payment" data-testid="button-enroll-service">
                    <Button variant="outline" className="hover-elevate">Enroll</Button>
                  </Link>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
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
    Target,
    Rocket,
  };
  return icons[iconName] || BookOpen;
}
