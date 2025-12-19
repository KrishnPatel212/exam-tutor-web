import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Quote } from "lucide-react";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "IELTS Student",
      score: "Band 8.5",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
      content: "The adaptive testing feature was a game-changer. It identified my weak points in reading and provided targeted practice. Improved from 6.5 to 8.5 in just 2 months!",
      rating: 5,
    },
    {
      name: "Michael Rodriguez",
      role: "GRE Student",
      score: "335/340",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      content: "The AI tutor chat helped me understand complex math concepts at my own pace. The analytics showed exactly where I needed to focus. Best prep platform I've used!",
      rating: 5,
    },
    {
      name: "Priya Sharma",
      role: "TOEFL Student",
      score: "118/120",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      content: "The speaking practice with AI feedback transformed my pronunciation. I was nervous about speaking, but the platform made practice feel natural and effective.",
      rating: 5,
    },
    {
      name: "James Wilson",
      role: "GMAT Student",
      score: "760",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
      content: "The personalized study schedule kept me on track with my busy work life. The score prediction was accurate within 10 points. Highly recommend!",
      rating: 5,
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="success" className="mb-4">
            Success Stories
          </Badge>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            Loved by
            <span className="text-gradient-primary"> 50,000+ Students</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            See how our platform has helped students around the world achieve 
            their dream scores and unlock new opportunities.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={testimonial.name} 
              variant="elevated"
              className="group"
            >
              <CardContent className="p-6">
                {/* Quote Icon */}
                <Quote className="w-10 h-10 text-primary/20 mb-4" />

                {/* Content */}
                <p className="text-foreground leading-relaxed mb-6">
                  "{testimonial.content}"
                </p>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-warning fill-current" />
                  ))}
                </div>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-primary/20"
                  />
                  <div className="flex-1">
                    <div className="font-bold text-foreground">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </div>
                  </div>
                  <Badge variant="success" className="font-bold">
                    {testimonial.score}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
