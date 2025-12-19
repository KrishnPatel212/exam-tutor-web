import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Zap, 
  BarChart3, 
  MessageSquare, 
  Headphones, 
  BookMarked, 
  Trophy,
  Sparkles,
  Clock
} from "lucide-react";

const FeaturesSection = () => {
  const features = [
    {
      icon: Zap,
      title: "Adaptive Testing",
      description: "Questions dynamically adjust to your skill level, ensuring optimal learning progression.",
      badge: "AI-Powered",
      color: "accent",
    },
    {
      icon: BarChart3,
      title: "Performance Analytics",
      description: "Detailed insights into your strengths and weaknesses with actionable recommendations.",
      badge: "Real-time",
      color: "primary",
    },
    {
      icon: MessageSquare,
      title: "AI Tutor Chat",
      description: "Get instant explanations and personalized guidance from our AI coaching assistant.",
      badge: "24/7 Support",
      color: "success",
    },
    {
      icon: Headphones,
      title: "Speaking Practice",
      description: "Practice speaking with AI-powered evaluation and detailed pronunciation feedback.",
      badge: "Voice AI",
      color: "warning",
    },
    {
      icon: BookMarked,
      title: "Smart Flashcards",
      description: "Spaced repetition system that optimizes your memory retention automatically.",
      badge: "SRS",
      color: "primary",
    },
    {
      icon: Trophy,
      title: "Gamified Learning",
      description: "Earn badges, maintain streaks, and compete on leaderboards to stay motivated.",
      badge: "Engagement",
      color: "accent",
    },
    {
      icon: Sparkles,
      title: "Writing Evaluation",
      description: "AI-powered essay scoring with detailed feedback on grammar, coherence, and structure.",
      badge: "Instant",
      color: "success",
    },
    {
      icon: Clock,
      title: "Study Scheduler",
      description: "Personalized study plans that adapt to your exam date and learning pace.",
      badge: "Smart Plan",
      color: "warning",
    },
  ];

  return (
    <section id="features" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="primary" className="mb-4">
            Features
          </Badge>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            Everything You Need to
            <span className="text-gradient-primary"> Ace Your Exam</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Our platform combines cutting-edge AI technology with proven learning 
            methodologies to deliver the most effective exam preparation experience.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={feature.title} 
              variant="elevated"
              className="group cursor-pointer hover:border-primary/20 transition-all duration-300"
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-${feature.color}/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className={`w-6 h-6 text-${feature.color}`} />
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {feature.badge}
                  </Badge>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
