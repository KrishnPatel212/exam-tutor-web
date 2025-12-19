import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="py-24 bg-gradient-primary relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary-foreground mb-6">
            Ready to Transform Your Exam Preparation?
          </h2>
          <p className="text-xl text-primary-foreground/80 mb-10">
            Join 50,000+ students who have achieved their dream scores with our 
            AI-powered platform. Start your journey today.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/auth/signup">
              <Button 
                size="xl" 
                className="bg-card text-primary hover:bg-card/90 shadow-lg gap-2 min-w-[220px]"
              >
                <Sparkles className="w-5 h-5" />
                Start Free Trial
              </Button>
            </Link>
            <Button 
              variant="outline" 
              size="xl"
              className="border-2 border-primary-foreground/30 text-primary-foreground bg-transparent hover:bg-primary-foreground/10 min-w-[220px]"
            >
              Schedule Demo
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>

          <p className="text-primary-foreground/60 mt-8 text-sm">
            No credit card required • Cancel anytime • 30-day money-back guarantee
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
