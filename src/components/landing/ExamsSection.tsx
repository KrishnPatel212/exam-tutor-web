import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Clock, Star } from "lucide-react";
import { Link } from "react-router-dom";

const ExamsSection = () => {
  const exams = [
    {
      name: "IELTS",
      fullName: "International English Language Testing System",
      students: "15K+",
      duration: "3 months",
      rating: "4.9",
      color: "from-red-500 to-orange-500",
      modules: ["Listening", "Reading", "Writing", "Speaking"],
    },
    {
      name: "GRE",
      fullName: "Graduate Record Examination",
      students: "12K+",
      duration: "2 months",
      rating: "4.8",
      color: "from-blue-500 to-cyan-500",
      modules: ["Verbal", "Quantitative", "Analytical Writing"],
    },
    {
      name: "TOEFL",
      fullName: "Test of English as a Foreign Language",
      students: "10K+",
      duration: "2 months",
      rating: "4.9",
      color: "from-emerald-500 to-teal-500",
      modules: ["Reading", "Listening", "Speaking", "Writing"],
    },
    {
      name: "GMAT",
      fullName: "Graduate Management Admission Test",
      students: "8K+",
      duration: "3 months",
      rating: "4.7",
      color: "from-purple-500 to-pink-500",
      modules: ["Verbal", "Quantitative", "Integrated Reasoning", "AWA"],
    },
    {
      name: "SAT",
      fullName: "Scholastic Assessment Test",
      students: "20K+",
      duration: "2 months",
      rating: "4.8",
      color: "from-amber-500 to-yellow-500",
      modules: ["Reading", "Writing", "Math"],
    },
    {
      name: "PTE",
      fullName: "Pearson Test of English",
      students: "6K+",
      duration: "1.5 months",
      rating: "4.8",
      color: "from-indigo-500 to-violet-500",
      modules: ["Speaking & Writing", "Reading", "Listening"],
    },
  ];

  return (
    <section id="courses" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="accent" className="mb-4">
            Exam Preparation
          </Badge>
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground mb-4">
            Choose Your
            <span className="text-gradient-accent"> Target Exam</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Comprehensive preparation courses for all major standardized tests, 
            with personalized study plans tailored to your goals.
          </p>
        </div>

        {/* Exams Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {exams.map((exam) => (
            <Card 
              key={exam.name} 
              variant="gradient"
              className="group overflow-hidden hover:shadow-hover transition-all duration-300"
            >
              <CardContent className="p-0">
                {/* Header with gradient */}
                <div className={`h-2 bg-gradient-to-r ${exam.color}`} />
                
                <div className="p-6">
                  {/* Exam Name */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-extrabold text-foreground">
                        {exam.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {exam.fullName}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 text-warning">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-sm font-semibold">{exam.rating}</span>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{exam.students} students</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{exam.duration}</span>
                    </div>
                  </div>

                  {/* Modules */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {exam.modules.map((module) => (
                      <Badge key={module} variant="secondary" className="text-xs">
                        {module}
                      </Badge>
                    ))}
                  </div>

                  {/* CTA */}
                  <Link to="/dashboard">
                    <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-300">
                      Start Preparation
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExamsSection;
