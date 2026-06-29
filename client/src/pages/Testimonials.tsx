import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, Quote } from "lucide-react";
import { useCms } from "@/hooks/useCms";
import { imageUrl } from "@/lib/sanity";
import { useEffect, useState } from "react";

export default function Testimonials() {
  const { data } = useCms();
  const testimonials = data?.testimonials ?? [];
  const [currentSlide, setCurrentSlide] = useState(0);
  const featuredTestimonials = testimonials.slice(0, 3);

  useEffect(() => {
    if (featuredTestimonials.length > 0) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % featuredTestimonials.length);
      }, 6000);
      return () => clearInterval(interval);
    }
  }, [featuredTestimonials.length]);

  return (
    <div className="min-h-screen pt-32 pb-20">
      <section className="max-w-7xl mx-auto px-6 mb-16">
        <div className="text-center">
          <Badge variant="secondary" className="mb-4">
            <Star className="w-3 h-3 mr-1" />
            Student Success Stories
          </Badge>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Hear From Our <span className="text-gradient-orange-purple font-serif">Students</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Real stories from students who achieved their dreams with guidance from Prepadoo Academy
          </p>
        </div>
      </section>

      {featuredTestimonials.length > 0 && (
        <section className="max-w-5xl mx-auto px-6 mb-20">
          <Card className="bg-gradient-orange-purple border-0 overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <div className="relative min-h-[300px] flex items-center">
                {featuredTestimonials.map((testimonial, idx) => (
                  <div
                    key={testimonial._id}
                    className={`absolute inset-0 transition-opacity duration-700 ${idx === currentSlide ? "opacity-100" : "opacity-0"}`}
                  >
                    <div className="flex flex-col items-center text-center space-y-6">
                      <Quote className="w-12 h-12 text-white/30" />
                      <p className="text-xl md:text-2xl text-white font-medium leading-relaxed max-w-3xl">
                        "{testimonial.quote}"
                      </p>
                      <div className="flex items-center gap-4">
                        <Avatar className="w-16 h-16 border-2 border-white/20">
                          {testimonial.image && (
                            <AvatarImage src={imageUrl(testimonial.image, 200)} alt={testimonial.name} />
                          )}
                          <AvatarFallback className="bg-white/20 text-white text-lg">
                            {testimonial.name.split(" ").map((n) => n[0]).join("")}
                          </AvatarFallback>
                        </Avatar>
                        <div className="text-left">
                          <div className="font-semibold text-white text-lg">{testimonial.name}</div>
                          <div className="text-white/80 text-sm">{testimonial.role}</div>
                          <div className="flex gap-1 mt-1">
                            {Array.from({ length: testimonial.rating }).map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-white text-white" />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-center gap-2 mt-8">
                {featuredTestimonials.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`w-2 h-2 rounded-full transition-all ${idx === currentSlide ? "bg-white w-8" : "bg-white/40 hover:bg-white/60"}`}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </section>
      )}

      <section className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">
            More <span className="text-gradient-orange-purple font-serif">Success Stories</span>
          </h2>
        </div>
        {testimonials.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <Card key={testimonial._id} className="hover-elevate transition-all">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-12 h-12">
                      {testimonial.image && (
                        <AvatarImage src={imageUrl(testimonial.image, 200)} alt={testimonial.name} />
                      )}
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {testimonial.name.split(" ").map((n) => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground leading-relaxed text-sm">"{testimonial.quote}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-muted-foreground">Student testimonials will appear here soon!</div>
        )}
      </section>
    </div>
  );
}
