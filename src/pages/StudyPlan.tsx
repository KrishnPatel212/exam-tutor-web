import { Calendar, Clock, CheckCircle2, Circle, Play, ChevronLeft, ChevronRight, Target, Flame } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const StudyPlan = () => {
  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const currentDay = 2; // Wednesday

  const todaysTasks = [
    { id: 1, title: "Listening Practice - Section 3", time: "30 min", status: "completed", type: "practice" },
    { id: 2, title: "Reading Passage Analysis", time: "45 min", status: "in-progress", type: "study" },
    { id: 3, title: "Vocabulary Review - Academic Words", time: "20 min", status: "pending", type: "review" },
    { id: 4, title: "Writing Task 2 Practice", time: "40 min", status: "pending", type: "practice" },
    { id: 5, title: "Speaking Mock with AI", time: "15 min", status: "pending", type: "mock" },
  ];

  const weeklyGoals = [
    { goal: "Complete 5 practice tests", progress: 3, total: 5 },
    { goal: "Study 10 hours", progress: 6.5, total: 10 },
    { goal: "Learn 50 new words", progress: 32, total: 50 },
    { goal: "Writing tasks", progress: 2, total: 3 },
  ];

  const upcomingMilestones = [
    { date: "Dec 15", title: "Full Mock Test 1", type: "test" },
    { date: "Dec 22", title: "Writing Assessment", type: "assessment" },
    { date: "Jan 5", title: "Speaking Mock", type: "mock" },
    { date: "Mar 15", title: "IELTS Exam Day", type: "exam" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <Calendar className="w-7 h-7 text-primary" />
            Study Plan
          </h1>
          <p className="text-muted-foreground">Stay on track with your personalized schedule</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="success" className="gap-1">
            <Flame className="w-4 h-4" />
            12 day streak
          </Badge>
        </div>
      </div>

      {/* Week Calendar */}
      <Card variant="elevated">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-6">
            <Button variant="ghost" size="icon">
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <h3 className="font-bold text-foreground">December 2024</h3>
            <Button variant="ghost" size="icon">
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
          <div className="grid grid-cols-7 gap-2">
            {weekDays.map((day, index) => (
              <div 
                key={day}
                className={`text-center p-3 rounded-xl cursor-pointer transition-all ${
                  index === currentDay 
                    ? "bg-primary text-primary-foreground" 
                    : index < currentDay 
                      ? "bg-success/10 text-success" 
                      : "bg-muted/50 hover:bg-muted"
                }`}
              >
                <div className="text-sm font-medium">{day}</div>
                <div className="text-lg font-bold mt-1">{9 + index}</div>
                {index < currentDay && (
                  <CheckCircle2 className="w-4 h-4 mx-auto mt-1" />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Today's Tasks */}
        <div className="lg:col-span-2">
          <Card variant="elevated">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Today's Schedule</CardTitle>
                  <CardDescription>Wednesday, December 11</CardDescription>
                </div>
                <Badge variant="secondary">5 tasks</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {todaysTasks.map((task) => (
                <div 
                  key={task.id}
                  className={`flex items-center gap-4 p-4 rounded-xl transition-colors cursor-pointer ${
                    task.status === "completed" 
                      ? "bg-success/5 border border-success/20" 
                      : task.status === "in-progress"
                        ? "bg-primary/5 border border-primary/20"
                        : "bg-muted/50 hover:bg-muted"
                  }`}
                >
                  <div className="flex-shrink-0">
                    {task.status === "completed" ? (
                      <CheckCircle2 className="w-6 h-6 text-success" />
                    ) : task.status === "in-progress" ? (
                      <div className="w-6 h-6 rounded-full border-2 border-primary flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
                      </div>
                    ) : (
                      <Circle className="w-6 h-6 text-muted-foreground" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className={`font-medium ${task.status === "completed" ? "text-muted-foreground line-through" : "text-foreground"}`}>
                      {task.title}
                    </h4>
                    <div className="flex items-center gap-2 mt-1">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{task.time}</span>
                    </div>
                  </div>
                  {task.status !== "completed" && (
                    <Button variant={task.status === "in-progress" ? "hero" : "outline"} size="sm" className="gap-2">
                      <Play className="w-4 h-4" />
                      {task.status === "in-progress" ? "Continue" : "Start"}
                    </Button>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Weekly Goals */}
          <Card variant="elevated">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5 text-primary" />
                Weekly Goals
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {weeklyGoals.map((goal, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-muted-foreground">{goal.goal}</span>
                    <span className="font-medium text-foreground">{goal.progress}/{goal.total}</span>
                  </div>
                  <Progress value={(goal.progress / goal.total) * 100} className="h-2" />
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Upcoming Milestones */}
          <Card variant="elevated">
            <CardHeader>
              <CardTitle className="text-lg">Milestones</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingMilestones.map((milestone, index) => (
                <div 
                  key={index}
                  className={`flex items-center gap-3 p-3 rounded-xl ${
                    milestone.type === "exam" 
                      ? "bg-accent/10 border border-accent/20" 
                      : "bg-muted/50"
                  }`}
                >
                  <div className={`w-2 h-2 rounded-full ${
                    milestone.type === "exam" ? "bg-accent" :
                    milestone.type === "test" ? "bg-primary" :
                    milestone.type === "assessment" ? "bg-warning" : "bg-success"
                  }`} />
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{milestone.title}</p>
                    <p className="text-sm text-muted-foreground">{milestone.date}</p>
                  </div>
                  {milestone.type === "exam" && (
                    <Badge variant="accent">Exam</Badge>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default StudyPlan;
