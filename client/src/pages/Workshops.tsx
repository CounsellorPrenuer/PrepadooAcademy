import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Users, Calendar, MapPin, Clock, CheckCircle, Building2 } from "lucide-react";
import { Link } from "wouter";

export default function Workshops() {
  const workshops = [
    {
      title: "SAT Prep Workshop for Schools",
      description: "Comprehensive SAT preparation program designed for high school students, covering both Math and English sections with proven strategies.",
      duration: "8 weeks",
      format: "In-person or Virtual",
      participants: "20-30 students per batch",
      highlights: [
        "Expert instruction from experienced SAT coaches",
        "Full-length practice tests and detailed analysis",
        "Personalized study plans and progress tracking",
        "Interactive problem-solving sessions"
      ]
    },
    {
      title: "College Admissions Seminar",
      description: "Guidance on navigating the college admissions process, from selecting universities to crafting compelling applications.",
      duration: "2 days",
      format: "Interactive seminar",
      participants: "15-25 students",
      highlights: [
        "University selection strategies",
        "Application essay writing techniques",
        "Interview preparation and tips",
        "Financial aid and scholarship guidance"
      ]
    },
    {
      title: "Career Guidance Workshop",
      description: "Help students discover their career paths, develop professional skills, and prepare for the job market.",
      duration: "4 weeks",
      format: "Hybrid (online + in-person)",
      participants: "15-20 students",
      highlights: [
        "Career exploration and assessment",
        "Resume and LinkedIn profile optimization",
        "Mock interviews and feedback",
        "Industry expert guest speakers"
      ]
    },
    {
      title: "Statement of Purpose Masterclass",
      description: "Intensive workshop on crafting powerful SOPs for graduate school and scholarship applications.",
      duration: "1 day",
      format: "Virtual workshop",
      participants: "10-15 students",
      highlights: [
        "Understanding what admission committees look for",
        "Structuring compelling narratives",
        "Personalized SOP review and feedback",
        "Common mistakes to avoid"
      ]
    }
  ];

  return (
    <div className="min-h-screen pt-32 pb-20">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 mb-16">
        <div className="text-center">
          <Badge variant="secondary" className="mb-4">
            <Building2 className="w-3 h-3 mr-1" />
            Workshops & Seminars
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Empowering <span className="text-gradient-orange-purple font-serif">Institutions</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Customized workshops and seminars for schools, colleges, and organizations. We bring expert guidance directly to your students through engaging, results-driven programs.
          </p>
        </div>
      </section>

      {/* Workshops Grid */}
      <section className="max-w-7xl mx-auto px-6 mb-16">
        <div className="grid lg:grid-cols-2 gap-6">
          {workshops.map((workshop, idx) => (
            <Card key={idx} className="hover-elevate transition-all" data-testid={`workshop-card-${idx}`}>
              <CardContent className="p-6 space-y-6">
                <div>
                  <h3 className="text-2xl font-semibold mb-3">{workshop.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {workshop.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-start gap-2">
                    <Clock className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                    <div>
                      <div className="text-xs text-muted-foreground">Duration</div>
                      <div className="text-sm font-medium">{workshop.duration}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                    <div>
                      <div className="text-xs text-muted-foreground">Format</div>
                      <div className="text-sm font-medium">{workshop.format}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 col-span-2">
                    <Users className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                    <div>
                      <div className="text-xs text-muted-foreground">Participants</div>
                      <div className="text-sm font-medium">{workshop.participants}</div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-3 text-sm">Key Highlights:</h4>
                  <ul className="space-y-2">
                    {workshop.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="w-4 h-4 mt-0.5 text-primary flex-shrink-0" />
                        <span className="text-muted-foreground">{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button variant="outline" className="w-full hover-elevate" data-testid={`button-inquire-${idx}`}>
                  Inquire About This Workshop
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Benefits Section */}
      <section className="bg-card/50 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Why Partner With <span className="text-gradient-orange-purple font-serif">Us</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Benefits for schools, colleges, and organizations
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Users,
                title: "Expert Facilitators",
                description: "Experienced educators with proven track records in their respective fields"
              },
              {
                icon: Calendar,
                title: "Flexible Scheduling",
                description: "We work around your institution's calendar and specific requirements"
              },
              {
                icon: CheckCircle,
                title: "Measurable Results",
                description: "Data-driven approach with clear outcomes and student progress tracking"
              }
            ].map((benefit, idx) => (
              <Card key={idx} className="hover-elevate transition-all" data-testid={`benefit-card-${idx}`}>
                <CardContent className="p-6 space-y-4 text-center">
                  <div className="w-14 h-14 rounded-full bg-accent mx-auto flex items-center justify-center">
                    <benefit.icon className="w-7 h-7 text-accent-foreground" />
                  </div>
                  <h3 className="font-semibold text-lg">{benefit.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {benefit.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-6 mt-16">
        <Card className="bg-gradient-orange-purple border-0">
          <CardContent className="p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Bring Expert Guidance to Your Institution
            </h2>
            <p className="text-white/90 mb-6 text-lg">
              Contact us to discuss customized workshops and seminars for your students
            </p>
            <Link href="/contact" data-testid="cta-contact-workshops">
              <Button size="lg" variant="secondary" className="hover-elevate">
                Schedule a Consultation
              </Button>
            </Link>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
