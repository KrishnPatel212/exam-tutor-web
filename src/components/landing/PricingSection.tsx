import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const PricingSection = () => {
  const plans = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      description: "Perfect for exploring the platform",
      features: [
        "1 exam preparation course",
        "Basic practice tests",
        "Limited AI chat (10/day)",
        "Progress tracking",
        "Community access",
      ],
      cta: "Get Started",
      variant: "outline" as const,
      popular: false,
    },
    {
      name: "Pro",
      price: "$19",
      period: "per month",
      description: "For serious exam preparation",
      features: [
        "All exam preparation courses",
        "Unlimited practice tests",
        "Unlimited AI tutor chat",
        "Advanced analytics",
        "Speaking & writing evaluation",
        "Personalized study plans",
        "Priority support",
      ],
      cta: "Start Free Trial",
      variant: "hero" as const,
      popular: true,
    },
    {
      name: "Premium",
      price: "$49",
      period: "per month",
      description: "For accelerated success",
      features: [
        "Everything in Pro",
        "1-on-1 tutor sessions (4/mo)",
        "Mock exam simulations",
        "Score guarantee",
        "Certificate on completion",
        "White-glove onboarding",
        "Dedicated success manager",
      ],
      cta: "Contact Sales",
      variant: "outline" as const,
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="primary" className="mb-4">
            Pricing
          </Badge>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            Simple, Transparent
            <span className="text-gradient-primary"> Pricing</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Choose the plan that fits your goals. All plans include a 7-day free trial.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <Card 
              key={plan.name}
              variant={plan.popular ? "gradient" : "elevated"}
              className={`relative ${plan.popular ? "border-2 border-primary shadow-glow scale-105" : ""}`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge variant="accent" className="gap-1 px-4 py-1">
                    <Sparkles className="w-3 h-3" />
                    Most Popular
                  </Badge>
                </div>
              )}
              
              <CardHeader className="text-center pb-0">
                <CardTitle className="text-xl">{plan.name}</CardTitle>
                <div className="mt-4">
                  <span className="text-4xl font-extrabold text-foreground">{plan.price}</span>
                  <span className="text-muted-foreground">/{plan.period}</span>
                </div>
                <CardDescription className="mt-2">{plan.description}</CardDescription>
              </CardHeader>
              
              <CardContent className="pt-6">
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-success/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-success" />
                      </div>
                      <span className="text-sm text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <Link to="/auth/signup">
                  <Button variant={plan.variant} className="w-full">
                    {plan.cta}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Money-back guarantee */}
        <p className="text-center text-muted-foreground mt-12">
          30-day money-back guarantee. No questions asked.
        </p>
      </div>
    </section>
  );
};

export default PricingSection;
