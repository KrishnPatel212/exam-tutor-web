import { Brain, TrendingUp, TrendingDown, Target, Zap, AlertCircle, CheckCircle2, BarChart3 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const AIAnalytics = () => {
  const overallScore = 7.2;
  const targetScore = 8.0;

  const skillBreakdown = [
    { skill: "Listening", current: 7.5, previous: 7.0, target: 8.0, trend: "up" },
    { skill: "Reading", current: 7.0, previous: 6.5, target: 8.0, trend: "up" },
    { skill: "Writing", current: 6.5, previous: 6.5, target: 7.5, trend: "stable" },
    { skill: "Speaking", current: 7.5, previous: 7.0, target: 8.0, trend: "up" },
  ];

  const weakAreas = [
    { area: "Complex sentence structures", skill: "Writing", priority: "high" },
    { area: "Inference questions", skill: "Reading", priority: "medium" },
    { area: "Accent variations", skill: "Listening", priority: "medium" },
  ];

  const strengths = [
    { area: "Vocabulary usage", skill: "Speaking", level: "Advanced" },
    { area: "Main idea identification", skill: "Reading", level: "Strong" },
    { area: "Note-taking speed", skill: "Listening", level: "Strong" },
  ];

  const recommendations = [
    { title: "Focus on Task 2 Essays", description: "Practice argumentative essays with complex structures", time: "2 hours/week" },
    { title: "Reading Speed Drills", description: "Improve scanning and skimming techniques", time: "30 min/day" },
    { title: "Speaking Mock Sessions", description: "Practice with AI tutor for Part 3 discussions", time: "3 sessions/week" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Brain className="w-7 h-7 text-primary" />
          AI Analytics
        </h1>
        <p className="text-muted-foreground">Personalized insights powered by AI analysis</p>
      </div>

      {/* Overall Score Card */}
      <Card variant="gradient" className="border-2 border-primary/20">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="flex items-center gap-6">
              <div className="relative">
                <div className="w-28 h-28 rounded-full bg-gradient-primary flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-card flex items-center justify-center">
                    <span className="text-4xl font-extrabold text-foreground">{overallScore}</span>
                  </div>
                </div>
              </div>
              <div>
                <h2 className="text-xl font-bold text-foreground">Predicted Band Score</h2>
                <p className="text-muted-foreground">Based on your recent performance</p>
                <div className="flex items-center gap-2 mt-2">
                  <Badge variant="success" className="gap-1">
                    <TrendingUp className="w-3 h-3" />
                    +0.5 this month
                  </Badge>
                  <Badge variant="secondary">Target: {targetScore}</Badge>
                </div>
              </div>
            </div>
            <div className="flex-1 max-w-md">
              <div className="text-sm text-muted-foreground mb-2">Progress to target</div>
              <Progress value={(overallScore / targetScore) * 100} className="h-3" />
              <div className="flex justify-between text-sm mt-1">
                <span className="text-muted-foreground">Current: {overallScore}</span>
                <span className="font-medium text-foreground">Target: {targetScore}</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Skill Breakdown */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {skillBreakdown.map((skill) => (
          <Card key={skill.skill} variant="elevated">
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-foreground">{skill.skill}</h3>
                {skill.trend === "up" ? (
                  <Badge variant="success" className="gap-1">
                    <TrendingUp className="w-3 h-3" />
                    +{(skill.current - skill.previous).toFixed(1)}
                  </Badge>
                ) : (
                  <Badge variant="secondary">Stable</Badge>
                )}
              </div>
              <div className="text-3xl font-extrabold text-foreground mb-2">{skill.current}</div>
              <Progress value={(skill.current / skill.target) * 100} className="h-2" />
              <p className="text-sm text-muted-foreground mt-2">Target: {skill.target}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Weak Areas */}
        <Card variant="elevated">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-warning" />
              Areas to Improve
            </CardTitle>
            <CardDescription>Focus on these to boost your score</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {weakAreas.map((item, index) => (
              <div key={index} className="flex items-center gap-4 p-4 rounded-xl bg-warning/5 border border-warning/20">
                <div className={`w-2 h-2 rounded-full ${
                  item.priority === "high" ? "bg-destructive" : "bg-warning"
                }`} />
                <div className="flex-1">
                  <h4 className="font-medium text-foreground">{item.area}</h4>
                  <p className="text-sm text-muted-foreground">{item.skill}</p>
                </div>
                <Badge variant={item.priority === "high" ? "destructive" : "warning"}>
                  {item.priority}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Strengths */}
        <Card variant="elevated">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-success" />
              Your Strengths
            </CardTitle>
            <CardDescription>Keep up the great work!</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {strengths.map((item, index) => (
              <div key={index} className="flex items-center gap-4 p-4 rounded-xl bg-success/5 border border-success/20">
                <CheckCircle2 className="w-5 h-5 text-success" />
                <div className="flex-1">
                  <h4 className="font-medium text-foreground">{item.area}</h4>
                  <p className="text-sm text-muted-foreground">{item.skill}</p>
                </div>
                <Badge variant="success">{item.level}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* AI Recommendations */}
      <Card variant="elevated">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-accent" />
            AI Recommendations
          </CardTitle>
          <CardDescription>Personalized study plan based on your analytics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            {recommendations.map((rec, index) => (
              <div key={index} className="p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors cursor-pointer">
                <h4 className="font-bold text-foreground mb-2">{rec.title}</h4>
                <p className="text-sm text-muted-foreground mb-3">{rec.description}</p>
                <Badge variant="secondary">{rec.time}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AIAnalytics;
