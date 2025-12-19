import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Play, Sparkles, Target, Brain, TrendingUp } from "lucide-react";

const HeroSection = () => {
  const stats = [
    { value: "50K+", label: "Students" },
    { value: "95%", label: "Pass Rate" },
    { value: "200+", label: "Courses" },
    { value: "4.9", label: "Rating" },
  ];

  return (
    <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-hero">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse-soft" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse-soft" style={{ animationDelay: "1s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/3 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 mb-6 animate-fade-in">
            <Badge variant="primary" className="py-1.5 px-4 gap-2">
              <Sparkles className="w-3.5 h-3.5" />
              AI-Powered Learning
            </Badge>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-6 animate-slide-up">
            Master Any Exam with
            <span className="block mt-2 text-gradient-primary">
              Intelligent Preparation
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: "0.1s" }}>
            Personalized learning paths, adaptive testing, and AI analytics help you 
            achieve your best score on IELTS, GRE, TOEFL, and more.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <Link to="/auth/signup">
              <Button variant="hero" size="xl" className="gap-2 min-w-[200px]">
                Start Learning Free
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Button variant="glass" size="xl" className="gap-2 min-w-[200px]">
              <Play className="w-5 h-5" />
              Watch Demo
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: "0.3s" }}>
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-extrabold text-primary mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Feature Cards Preview */}
        <div className="mt-20 grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {[
            {
              icon: Target,
              title: "Adaptive Learning",
              description: "AI adjusts difficulty based on your performance",
              color: "primary",
            },
            {
              icon: Brain,
              title: "Smart Analytics",
              description: "Track progress with detailed skill insights",
              color: "accent",
            },
            {
              icon: TrendingUp,
              title: "Score Prediction",
              description: "Get accurate predictions of your exam score",
              color: "success",
            },
          ].map((feature, index) => (
            <div
              key={feature.title}
              className="group p-6 rounded-2xl bg-card/60 backdrop-blur-sm border border-border hover:border-primary/30 hover:shadow-card transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${0.4 + index * 0.1}s` }}
            >
              <div className={`w-12 h-12 rounded-xl bg-${feature.color}/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className={`w-6 h-6 text-${feature.color}`} />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
