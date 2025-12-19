import { Target, Clock, CheckCircle2, Play, Lock, Trophy, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const PracticeTests = () => {
  const testCategories = [
    { name: "Listening", icon: "🎧", tests: 12, completed: 8, avgScore: 7.5 },
    { name: "Reading", icon: "📚", tests: 15, completed: 10, avgScore: 7.0 },
    { name: "Writing", icon: "✍️", tests: 10, completed: 5, avgScore: 6.5 },
    { name: "Speaking", icon: "🎙️", tests: 8, completed: 6, avgScore: 7.0 },
  ];

  const recentTests = [
    { id: 1, name: "IELTS Academic Reading Test 5", type: "Reading", duration: "60 min", score: 7.5, date: "2 days ago", status: "completed" },
    { id: 2, name: "Listening Practice Test 8", type: "Listening", duration: "40 min", score: 8.0, date: "3 days ago", status: "completed" },
    { id: 3, name: "Writing Task 2 - Essay", type: "Writing", duration: "40 min", score: null, date: "Today", status: "pending" },
    { id: 4, name: "Speaking Mock Interview", type: "Speaking", duration: "15 min", score: null, date: null, status: "locked" },
  ];

  const mockTests = [
    { id: 1, name: "Full IELTS Mock Test 1", duration: "2h 45m", questions: 80, difficulty: "Medium", premium: false },
    { id: 2, name: "Full IELTS Mock Test 2", duration: "2h 45m", questions: 80, difficulty: "Hard", premium: false },
    { id: 3, name: "Cambridge Practice Test", duration: "2h 45m", questions: 80, difficulty: "Hard", premium: true },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Practice Tests</h1>
        <p className="text-muted-foreground">Prepare with real exam-style questions</p>
      </div>

      {/* Test Categories Overview */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {testCategories.map((category) => (
          <Card key={category.name} variant="gradient" className="cursor-pointer hover:shadow-hover transition-all">
            <CardContent className="p-5">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-3xl">{category.icon}</span>
                <div>
                  <h3 className="font-bold text-foreground">{category.name}</h3>
                  <p className="text-sm text-muted-foreground">{category.completed}/{category.tests} completed</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <Progress value={(category.completed / category.tests) * 100} className="h-2 flex-1 mr-3" />
                <Badge variant="success">Avg: {category.avgScore}</Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Tests */}
        <Card variant="elevated">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-primary" />
              Recent Tests
            </CardTitle>
            <CardDescription>Your latest practice sessions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentTests.map((test) => (
              <div 
                key={test.id}
                className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  test.status === "completed" ? "bg-success/10" :
                  test.status === "pending" ? "bg-warning/10" : "bg-muted"
                }`}>
                  {test.status === "completed" ? (
                    <CheckCircle2 className="w-5 h-5 text-success" />
                  ) : test.status === "pending" ? (
                    <Play className="w-5 h-5 text-warning" />
                  ) : (
                    <Lock className="w-5 h-5 text-muted-foreground" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-foreground truncate">{test.name}</h4>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>{test.type}</span>
                    <span>•</span>
                    <span>{test.duration}</span>
                    {test.date && (
                      <>
                        <span>•</span>
                        <span>{test.date}</span>
                      </>
                    )}
                  </div>
                </div>
                {test.score && (
                  <Badge variant="primary" className="text-lg font-bold">
                    {test.score}
                  </Badge>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Full Mock Tests */}
        <Card variant="elevated">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-accent" />
              Full Mock Tests
            </CardTitle>
            <CardDescription>Simulate the real exam experience</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {mockTests.map((test) => (
              <div 
                key={test.id}
                className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Target className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium text-foreground">{test.name}</h4>
                    {test.premium && (
                      <Badge variant="accent" className="text-xs">PRO</Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span>{test.duration}</span>
                    <span>•</span>
                    <span>{test.questions} questions</span>
                    <span>•</span>
                    <span>{test.difficulty}</span>
                  </div>
                </div>
                <Button variant={test.premium ? "outline" : "hero"} size="sm">
                  {test.premium ? "Unlock" : "Start"}
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Quick Start Section */}
      <Card variant="glass" className="bg-gradient-primary text-primary-foreground">
        <CardContent className="p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold mb-1">Ready to test your skills?</h3>
            <p className="opacity-90">Take a quick 10-minute diagnostic test to identify areas for improvement.</p>
          </div>
          <Button variant="secondary" size="lg" className="gap-2 whitespace-nowrap">
            <TrendingUp className="w-5 h-5" />
            Quick Diagnostic
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default PracticeTests;
