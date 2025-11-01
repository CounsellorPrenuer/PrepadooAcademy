import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookOpen, TrendingUp, Award, CheckCircle, GraduationCap, Globe } from "lucide-react";
import { Link } from "wouter";

export default function Admissions() {
  const satFeatures = [
    "Comprehensive Math and English curriculum",
    "Full-length practice tests under timed conditions",
    "Personalized study plans based on diagnostic results",
    "Small batch sizes for individual attention",
    "Proven strategies to maximize scores",
    "Regular progress tracking and parent updates",
    "Access to premium study materials and resources",
    "Mock tests with detailed performance analysis"
  ];

  const admissionsServices = [
    {
      icon: Globe,
      title: "Study Abroad Guidance",
      description: "Expert advice on selecting universities, understanding admission requirements, and navigating application processes for top institutions worldwide."
    },
    {
      icon: GraduationCap,
      title: "Indian University Admissions",
      description: "Guidance for IITs, NITs, and other premier Indian institutions including entrance exam preparation and counseling."
    },
    {
      icon: Award,
      title: "Scholarship Assistance",
      description: "Help identifying and applying for scholarships and financial aid opportunities to make education more affordable."
    }
  ];

  const successStories = [
    { university: "Harvard University", count: 15 },
    { university: "Stanford University", count: 12 },
    { university: "MIT", count: 10 },
    { university: "Oxford University", count: 8 },
    { university: "IIT Bombay", count: 25 },
    { university: "IIM Ahmedabad", count: 18 }
  ];

  return (
    <div className="min-h-screen pt-32 pb-20">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 mb-16">
        <div className="text-center">
          <Badge variant="secondary" className="mb-4">
            <GraduationCap className="w-3 h-3 mr-1" />
            Admissions & SAT Programs
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Your Path to <span className="text-gradient-orange-purple font-serif">Top Universities</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Expert SAT coaching and comprehensive admissions guidance to help you secure your dream university, both in India and abroad.
          </p>
        </div>
      </section>

      {/* SAT Preparation Section */}
      <section className="max-w-7xl mx-auto px-6 mb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div>
              <Badge variant="secondary" className="mb-3">SAT Coaching</Badge>
              <h2 className="text-3xl font-bold mb-4">
                Achieve Your Target <span className="text-gradient-orange-purple font-serif">SAT Score</span>
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Our proven SAT preparation program has helped thousands of students achieve scores above 1500. With expert instructors, personalized attention, and comprehensive materials, we ensure you're fully prepared to excel.
              </p>
            </div>

            <div className="space-y-3">
              {satFeatures.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-3" data-testid={`sat-feature-${idx}`}>
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{feature}</span>
                </div>
              ))}
            </div>

            <div className="flex gap-4 pt-4">
              <Link href="/contact" data-testid="button-sat-inquiry">
                <Button className="hover-elevate">Inquire Now</Button>
              </Link>
              <Link href="/payment" data-testid="button-sat-enroll">
                <Button variant="outline" className="hover-elevate">Enroll in SAT Prep</Button>
              </Link>
            </div>
          </div>

          <Card className="hover-elevate">
            <CardContent className="p-8 space-y-6">
              <div className="text-center">
                <div className="text-6xl font-bold text-gradient-orange-purple mb-2">
                  1500+
                </div>
                <p className="text-muted-foreground">Average Student Score</p>
              </div>
              <div className="grid grid-cols-3 gap-4 pt-6 border-t">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">95%</div>
                  <div className="text-xs text-muted-foreground mt-1">Success Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">5000+</div>
                  <div className="text-xs text-muted-foreground mt-1">Students</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary">10+</div>
                  <div className="text-xs text-muted-foreground mt-1">Years</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Admissions Guidance Section */}
      <section className="bg-card/50 py-16 mb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">
              Admissions <span className="text-gradient-orange-purple font-serif">Guidance</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              End-to-end support for your university applications
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {admissionsServices.map((service, idx) => (
              <Card key={idx} className="hover-elevate transition-all" data-testid={`admission-service-${idx}`}>
                <CardContent className="p-6 space-y-4 text-center">
                  <div className="w-14 h-14 rounded-full gradient-orange-purple mx-auto flex items-center justify-center">
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories Section */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">
            Our Students Are At <span className="text-gradient-orange-purple font-serif">Top Universities</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join the ranks of successful students who achieved their dreams
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {successStories.map((story, idx) => (
            <Card key={idx} className="hover-elevate" data-testid={`success-story-${idx}`}>
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <div className="font-semibold text-lg">{story.university}</div>
                  <div className="text-sm text-muted-foreground">Students admitted</div>
                </div>
                <div className="text-3xl font-bold text-primary">
                  {story.count}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Link href="/testimonials" data-testid="link-view-testimonials">
            <Button variant="outline" size="lg" className="hover-elevate">
              View Student Testimonials
            </Button>
          </Link>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-6 mt-20">
        <Card className="bg-gradient-orange-purple border-0">
          <CardContent className="p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Start Your Journey to Success
            </h2>
            <p className="text-white/90 mb-6 text-lg">
              Let us help you achieve your academic dreams with expert guidance and proven results
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact" data-testid="cta-contact-admissions">
                <Button size="lg" variant="secondary" className="hover-elevate">
                  Schedule Consultation
                </Button>
              </Link>
              <Link href="/payment" data-testid="cta-enroll-admissions">
                <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/30 hover:bg-white/20">
                  Enroll Now
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
