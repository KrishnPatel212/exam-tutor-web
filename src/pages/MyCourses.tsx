import { BookOpen, Clock, Play, Star, Filter, Search } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

const MyCourses = () => {
  const courses = [
    { id: 1, name: "IELTS Reading Mastery", progress: 65, lessons: "12/18", image: "📚", category: "Reading", duration: "6h 30m", rating: 4.8 },
    { id: 2, name: "Academic Writing Excellence", progress: 42, lessons: "5/12", image: "✍️", category: "Writing", duration: "8h 15m", rating: 4.9 },
    { id: 3, name: "Speaking Confidence Builder", progress: 88, lessons: "14/16", image: "🎙️", category: "Speaking", duration: "4h 45m", rating: 4.7 },
    { id: 4, name: "Listening Comprehension Pro", progress: 30, lessons: "3/10", image: "🎧", category: "Listening", duration: "5h 20m", rating: 4.6 },
    { id: 5, name: "Grammar Fundamentals", progress: 100, lessons: "20/20", image: "📝", category: "Grammar", duration: "7h 00m", rating: 4.8 },
    { id: 6, name: "Vocabulary Builder", progress: 55, lessons: "11/20", image: "📖", category: "Vocabulary", duration: "10h 00m", rating: 4.5 },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">My Courses</h1>
          <p className="text-muted-foreground">Track your learning progress</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search courses..." className="pl-10 w-64" />
          </div>
          <Button variant="outline" size="icon">
            <Filter className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <Card key={course.id} variant="elevated" className="group hover:shadow-hover transition-all duration-300 cursor-pointer">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-card flex items-center justify-center text-3xl shadow-soft">
                  {course.image}
                </div>
                <Badge variant="secondary">{course.category}</Badge>
              </div>
              
              <h3 className="font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                {course.name}
              </h3>
              
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {course.duration}
                </span>
                <span className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-warning" />
                  {course.rating}
                </span>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{course.lessons} lessons</span>
                  <span className="font-semibold text-foreground">{course.progress}%</span>
                </div>
                <Progress value={course.progress} className="h-2" />
              </div>

              <Button 
                variant={course.progress === 100 ? "outline" : "hero"} 
                className="w-full gap-2"
              >
                <Play className="w-4 h-4" />
                {course.progress === 100 ? "Review Course" : "Continue"}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default MyCourses;
