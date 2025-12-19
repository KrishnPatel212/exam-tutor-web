import { Trophy, Medal, Star, Flame, Target, BookOpen, Clock, Zap, Lock, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const Achievements = () => {
  const stats = {
    totalPoints: 2450,
    rank: 234,
    percentile: "Top 5%",
    badges: 12,
  };

  const achievements = [
    { id: 1, name: "First Steps", description: "Complete your first lesson", icon: "🎯", earned: true, date: "Dec 1, 2024" },
    { id: 2, name: "Week Warrior", description: "7 day learning streak", icon: "🔥", earned: true, date: "Dec 7, 2024" },
    { id: 3, name: "Test Champion", description: "Score 8+ on any practice test", icon: "🏆", earned: true, date: "Dec 8, 2024" },
    { id: 4, name: "Vocabulary Master", description: "Learn 100 new words", icon: "📚", earned: false, progress: 65 },
    { id: 5, name: "Writing Pro", description: "Complete 10 writing tasks", icon: "✍️", earned: false, progress: 50 },
    { id: 6, name: "Speaking Star", description: "30 minutes of speaking practice", icon: "🎙️", earned: true, date: "Dec 5, 2024" },
    { id: 7, name: "Consistency King", description: "30 day learning streak", icon: "👑", earned: false, progress: 40 },
    { id: 8, name: "Perfect Score", description: "Get 100% on any section", icon: "⭐", earned: false, progress: 0 },
  ];

  const leaderboard = [
    { rank: 1, name: "Alex M.", points: 5420, avatar: "🥇" },
    { rank: 2, name: "Sarah K.", points: 4890, avatar: "🥈" },
    { rank: 3, name: "James L.", points: 4650, avatar: "🥉" },
    { rank: 234, name: "You", points: 2450, avatar: "👤", isUser: true },
  ];

  const dailyChallenges = [
    { id: 1, title: "Complete 3 reading passages", reward: 50, completed: true },
    { id: 2, title: "Practice speaking for 10 min", reward: 30, completed: false },
    { id: 3, title: "Learn 10 new vocabulary words", reward: 40, completed: false },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <Trophy className="w-7 h-7 text-accent" />
          Achievements
        </h1>
        <p className="text-muted-foreground">Track your progress and earn rewards</p>
      </div>

      {/* Stats Overview */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card variant="gradient">
          <CardContent className="p-5 text-center">
            <Zap className="w-8 h-8 mx-auto text-accent mb-2" />
            <div className="text-3xl font-extrabold text-foreground">{stats.totalPoints}</div>
            <p className="text-sm text-muted-foreground">Total Points</p>
          </CardContent>
        </Card>
        <Card variant="gradient">
          <CardContent className="p-5 text-center">
            <Medal className="w-8 h-8 mx-auto text-primary mb-2" />
            <div className="text-3xl font-extrabold text-foreground">#{stats.rank}</div>
            <p className="text-sm text-muted-foreground">Global Rank</p>
          </CardContent>
        </Card>
        <Card variant="gradient">
          <CardContent className="p-5 text-center">
            <Star className="w-8 h-8 mx-auto text-warning mb-2" />
            <div className="text-3xl font-extrabold text-foreground">{stats.percentile}</div>
            <p className="text-sm text-muted-foreground">Percentile</p>
          </CardContent>
        </Card>
        <Card variant="gradient">
          <CardContent className="p-5 text-center">
            <Trophy className="w-8 h-8 mx-auto text-success mb-2" />
            <div className="text-3xl font-extrabold text-foreground">{stats.badges}</div>
            <p className="text-sm text-muted-foreground">Badges Earned</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Achievements Grid */}
        <div className="lg:col-span-2">
          <Card variant="elevated">
            <CardHeader>
              <CardTitle>All Achievements</CardTitle>
              <CardDescription>{achievements.filter(a => a.earned).length} of {achievements.length} unlocked</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 gap-4">
                {achievements.map((achievement) => (
                  <div 
                    key={achievement.id}
                    className={`p-4 rounded-xl border transition-all ${
                      achievement.earned 
                        ? "bg-success/5 border-success/20" 
                        : "bg-muted/50 border-transparent opacity-75"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`text-3xl ${!achievement.earned && "grayscale"}`}>
                        {achievement.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h4 className="font-bold text-foreground">{achievement.name}</h4>
                          {achievement.earned ? (
                            <CheckCircle2 className="w-4 h-4 text-success" />
                          ) : (
                            <Lock className="w-4 h-4 text-muted-foreground" />
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{achievement.description}</p>
                        {achievement.earned ? (
                          <p className="text-xs text-success mt-2">Earned {achievement.date}</p>
                        ) : (
                          <div className="mt-2">
                            <Progress value={achievement.progress} className="h-1.5" />
                            <p className="text-xs text-muted-foreground mt-1">{achievement.progress}% complete</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Daily Challenges */}
          <Card variant="elevated" className="border-2 border-accent/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-accent" />
                Daily Challenges
              </CardTitle>
              <CardDescription>Complete for bonus points</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {dailyChallenges.map((challenge) => (
                <div 
                  key={challenge.id}
                  className={`flex items-center gap-3 p-3 rounded-xl ${
                    challenge.completed ? "bg-success/5" : "bg-muted/50"
                  }`}
                >
                  {challenge.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0" />
                  ) : (
                    <div className="w-5 h-5 rounded-full border-2 border-muted-foreground flex-shrink-0" />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm ${challenge.completed ? "text-muted-foreground line-through" : "text-foreground"}`}>
                      {challenge.title}
                    </p>
                  </div>
                  <Badge variant={challenge.completed ? "success" : "secondary"}>
                    +{challenge.reward}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Leaderboard */}
          <Card variant="elevated">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="w-5 h-5 text-warning" />
                Leaderboard
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {leaderboard.map((user) => (
                <div 
                  key={user.rank}
                  className={`flex items-center gap-3 p-3 rounded-xl ${
                    user.isUser ? "bg-primary/10 border border-primary/20" : "bg-muted/50"
                  }`}
                >
                  <span className="text-xl">{user.avatar}</span>
                  <div className="flex-1">
                    <p className={`font-medium ${user.isUser ? "text-primary" : "text-foreground"}`}>
                      {user.name}
                    </p>
                    <p className="text-sm text-muted-foreground">{user.points.toLocaleString()} pts</p>
                  </div>
                  <Badge variant={user.isUser ? "primary" : "secondary"}>#{user.rank}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Achievements;
