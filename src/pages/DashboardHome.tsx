import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Target,
  Flame,
  Trophy,
  TrendingUp,
  Play,
  Clock,
  ChevronRight,
  Brain,
  Zap,
  MessageSquare,
  Calendar,
  Star,
} from "lucide-react";

const DashboardHome = () => {
  const activeExam = "IELTS";

  const stats = [
    { label: "Current Streak", value: "12", unit: "days", icon: Flame, color: "accent" },
    { label: "Practice Tests", value: "24", unit: "completed", icon: Target, color: "primary" },
    { label: "Study Hours", value: "48", unit: "this month", icon: Clock, color: "success" },
    { label: "Global Rank", value: "#234", unit: "top 5%", icon: Trophy, color: "warning" },
  ];

  const skillMap = [
    { name: "Listening", score: 85, trend: "+5" },
    { name: "Reading", score: 72, trend: "+3" },
    { name: "Writing", score: 68, trend: "+8" },
    { name: "Speaking", score: 75, trend: "+2" },
  ];

  const recentCourses = [
    { name: "IELTS Reading Mastery", progress: 65, lessons: "12/18", image: "📚" },
    { name: "Academic Writing", progress: 42, lessons: "5/12", image: "✍️" },
    { name: "Speaking Confidence", progress: 88, lessons: "14/16", image: "🎙️" },
  ];

  const upcomingTasks = [
    { title: "Mock Test: Listening", time: "Today, 3:00 PM", type: "test" },
    { title: "Review: Essay Feedback", time: "Today, 5:00 PM", type: "review" },
    { title: "Practice: Reading Passage", time: "Tomorrow, 10:00 AM", type: "practice" },
  ];

  return (
    <>
      {/* Active Exam Badge */}
      <div className="flex items-center gap-4 mb-8">
        <Badge variant="primary" className="px-4 py-2 text-sm">
          Preparing for: {activeExam}
        </Badge>
        <Badge variant="secondary" className="px-4 py-2 text-sm">
          <Calendar className="w-4 h-4 mr-2" />
          Target: March 15, 2025
        </Badge>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <Card key={stat.label} variant="gradient" className="overflow-hidden">
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-3xl font-extrabold text-foreground">{stat.value}</span>
                    <span className="text-sm text-muted-foreground">{stat.unit}</span>
                  </div>
                </div>
                <div className={`w-10 h-10 rounded-xl bg-${stat.color}/10 flex items-center justify-center`}>
                  <stat.icon className={`w-5 h-5 text-${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Continue Learning */}
          <Card variant="elevated">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div>
                <CardTitle>Continue Learning</CardTitle>
                <CardDescription>Pick up where you left off</CardDescription>
              </div>
              <Button variant="ghost" size="sm" className="gap-1">
                View All <ChevronRight className="w-4 h-4" />
              </Button>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentCourses.map((course) => (
                <div
                  key={course.name}
                  className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors cursor-pointer group"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-card flex items-center justify-center text-2xl">
                    {course.image}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-foreground truncate">{course.name}</h4>
                    <div className="flex items-center gap-3 mt-1">
                      <Progress value={course.progress} className="h-2 flex-1" />
                      <span className="text-sm text-muted-foreground whitespace-nowrap">
                        {course.lessons} lessons
                      </span>
                    </div>
                  </div>
                  <Button variant="hero" size="icon" className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* AI Skill Heatmap */}
          <Card variant="elevated">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-primary" />
                <CardTitle>AI Skill Analysis</CardTitle>
              </div>
              <CardDescription>Your performance across different skills</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                {skillMap.map((skill) => (
                  <div key={skill.name} className="p-4 rounded-xl bg-muted/50">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-medium text-foreground">{skill.name}</span>
                      <Badge variant="success" className="text-xs">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        {skill.trend}
                      </Badge>
                    </div>
                    <div className="flex items-end gap-3">
                      <span className="text-3xl font-extrabold text-foreground">{skill.score}</span>
                      <Progress value={skill.score} className="h-2 flex-1 mb-2" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Quick Actions */}
          <Card variant="gradient" className="border-2 border-primary/20">
            <CardContent className="p-6">
              <h3 className="font-bold text-foreground mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-accent" />
                Quick Actions
              </h3>
              <div className="space-y-3">
                <Button variant="hero" className="w-full justify-start gap-3">
                  <Target className="w-5 h-5" />
                  Start Practice Test
                </Button>
                <Button variant="outline" className="w-full justify-start gap-3">
                  <MessageSquare className="w-5 h-5" />
                  Chat with AI Tutor
                </Button>
                <Button variant="outline" className="w-full justify-start gap-3">
                  <Star className="w-5 h-5" />
                  Daily Challenge
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Tasks */}
          <Card variant="elevated">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">Today's Schedule</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {upcomingTasks.map((task, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
                  >
                    <div className={`w-2 h-2 rounded-full ${
                      task.type === "test" ? "bg-accent" :
                      task.type === "review" ? "bg-primary" : "bg-success"
                    }`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{task.title}</p>
                      <p className="text-xs text-muted-foreground">{task.time}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Motivational Quote */}
          <Card variant="glass" className="bg-gradient-primary text-primary-foreground">
            <CardContent className="p-6">
              <p className="text-lg font-medium italic mb-4">
                "Success is the sum of small efforts, repeated day in and day out."
              </p>
              <p className="text-sm opacity-80">— Robert Collier</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
};

export default DashboardHome;
