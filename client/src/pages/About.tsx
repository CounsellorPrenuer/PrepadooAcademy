import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, BookOpen, Users, Target, Heart, Lightbulb, User } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { HomepageContent } from "@shared/schema";

export default function About() {
  const [imageError, setImageError] = useState(false);
  const { data: homepage, isLoading } = useQuery<HomepageContent>({
    queryKey: ["/api/homepage"],
  });

  return (
    <div className="min-h-screen pt-32 pb-20">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 mb-20">
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-4">
            <Heart className="w-3 h-3 mr-1" />
            About Us
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Meet <span className="text-gradient-orange-purple font-serif">Raghuveer Pasapula</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {isLoading 
              ? "An educator and mentor with a passion for helping students find their path"
              : homepage?.aboutTitle || "An educator and mentor with a passion for helping students find their path"
            }
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-card">
              {!imageError ? (
                <img
                  src="/attached_assets/image_1762010263957.png"
                  alt="Raghuveer Pasapula"
                  className="w-full h-auto object-cover"
                  data-testid="img-about-raghuveer"
                  onError={() => setImageError(true)}
                  loading="lazy"
                />
              ) : (
                <div className="w-full aspect-square flex items-center justify-center">
                  <User className="w-32 h-32 text-muted-foreground" />
                </div>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <div className="prose prose-lg max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                {isLoading
                  ? "I am an educator and mentor with a passion for helping students find their path. Over the years, I have successfully tutored thousands for SAT and mentored students for top universities and B-Schools across the globe."
                  : homepage?.aboutContent || "I am an educator and mentor with a passion for helping students find their path. Over the years, I have successfully tutored thousands for SAT and mentored students for top universities and B-Schools across the globe."
                }
              </p>
              <p className="text-muted-foreground leading-relaxed">
                With a background in EdTech and corporate training, I bring a unique perspective that combines academic excellence with real-world career insights. At Prepadoo Academy, we prepare students not just for tests, but for their future.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                My approach is personalized, student-focused, and results-driven. I believe every student has unique potential, and my role is to help them discover and achieve it through guidance, clarity, and future-ready preparation.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              <Card className="hover-elevate">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-primary" data-testid="about-stat-students">
                    {isLoading ? "1000+" : `${homepage?.statsStudentsMentored || 1000}+`}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">Students</div>
                </CardContent>
              </Card>
              <Card className="hover-elevate">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-primary" data-testid="about-stat-success">
                    {isLoading ? "95%" : `${homepage?.statsSuccessRate || 95}%`}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">Success</div>
                </CardContent>
              </Card>
              <Card className="hover-elevate">
                <CardContent className="p-4 text-center">
                  <div className="text-2xl font-bold text-primary" data-testid="about-stat-years">
                    {isLoading ? "10+" : `${homepage?.statsYearsExperience || 10}+`}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">Years</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-card/50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Core <span className="text-gradient-orange-purple font-serif">Values</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Target,
                title: "Student-Focused",
                description: "Every decision we make puts the student's success and well-being first. We tailor our approach to meet individual needs and goals."
              },
              {
                icon: Award,
                title: "Excellence",
                description: "We maintain the highest standards in education and mentorship, continuously improving our methods to deliver outstanding results."
              },
              {
                icon: Heart,
                title: "Empathy",
                description: "Understanding the challenges students face, we provide compassionate support throughout their academic journey."
              },
              {
                icon: Lightbulb,
                title: "Innovation",
                description: "We embrace modern teaching methods and technology to make learning engaging, effective, and accessible."
              },
              {
                icon: Users,
                title: "Community",
                description: "Building a supportive network where students, mentors, and families work together towards common goals."
              },
              {
                icon: BookOpen,
                title: "Lifelong Learning",
                description: "We instill a passion for continuous growth and development that extends far beyond test scores."
              }
            ].map((value, idx) => (
              <Card key={idx} className="hover-elevate transition-all" data-testid={`value-card-${idx}`}>
                <CardContent className="p-6 space-y-4">
                  <div className="w-12 h-12 rounded-lg gradient-purple-orange flex items-center justify-center">
                    <value.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 font-serif">
            Our Mission
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed mb-8">
            "To empower students with the knowledge, skills, and confidence they need to achieve their academic dreams and build successful careers. We believe in nurturing not just test-takers, but future leaders who are prepared to make a positive impact in the world."
          </p>
          <div className="flex items-center justify-center gap-3">
            <div className="w-16 h-0.5 bg-gradient-orange-purple" />
            <Award className="w-8 h-8 text-primary" />
            <div className="w-16 h-0.5 bg-gradient-orange-purple" />
          </div>
        </div>
      </section>
    </div>
  );
}
