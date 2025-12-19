import { useState } from "react";
import { MessageSquare, Send, Bot, User, Sparkles, BookOpen, Target, Mic } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

const AITutor = () => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hello! I'm your AI tutor. How can I help you prepare for your IELTS exam today? You can ask me about any topic, practice speaking, or get writing feedback." }
  ]);

  const quickPrompts = [
    { icon: "✍️", label: "Review my essay", prompt: "Can you help me review my Task 2 essay?" },
    { icon: "🎙️", label: "Speaking practice", prompt: "Let's practice Part 2 speaking - give me a cue card" },
    { icon: "📚", label: "Reading tips", prompt: "What strategies can help me improve my reading speed?" },
    { icon: "🎧", label: "Listening help", prompt: "How can I better understand different accents?" },
  ];

  const studyTopics = [
    { topic: "Grammar Essentials", sessions: 12, icon: BookOpen },
    { topic: "Vocabulary Building", sessions: 8, icon: Sparkles },
    { topic: "Exam Strategies", sessions: 15, icon: Target },
  ];

  const handleSend = () => {
    if (!message.trim()) return;
    setMessages([...messages, { role: "user", content: message }]);
    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        role: "assistant", 
        content: "I understand you want to work on that. Let me help you with a structured approach. Would you like me to provide some practice exercises or explain the key concepts first?" 
      }]);
    }, 1000);
    setMessage("");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
          <MessageSquare className="w-7 h-7 text-primary" />
          AI Tutor
        </h1>
        <p className="text-muted-foreground">Your personal IELTS preparation assistant</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Chat Section */}
        <div className="lg:col-span-2">
          <Card variant="elevated" className="h-[600px] flex flex-col">
            <CardHeader className="border-b border-border pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center">
                  <Bot className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <CardTitle className="text-lg">PrepAI Tutor</CardTitle>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
                    <span className="text-sm text-muted-foreground">Online</span>
                  </div>
                </div>
              </div>
            </CardHeader>
            
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((msg, index) => (
                  <div key={index} className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""}`}>
                    {msg.role === "assistant" && (
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Bot className="w-4 h-4 text-primary" />
                      </div>
                    )}
                    <div className={`max-w-[80%] p-4 rounded-2xl ${
                      msg.role === "user" 
                        ? "bg-primary text-primary-foreground rounded-tr-sm" 
                        : "bg-muted rounded-tl-sm"
                    }`}>
                      <p className="text-sm">{msg.content}</p>
                    </div>
                    {msg.role === "user" && (
                      <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                        <User className="w-4 h-4 text-accent" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Quick Prompts */}
            <div className="p-4 border-t border-border">
              <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
                {quickPrompts.map((prompt, index) => (
                  <Button 
                    key={index}
                    variant="outline" 
                    size="sm"
                    className="whitespace-nowrap gap-2"
                    onClick={() => setMessage(prompt.prompt)}
                  >
                    <span>{prompt.icon}</span>
                    {prompt.label}
                  </Button>
                ))}
              </div>
              
              <div className="flex gap-2">
                <Button variant="outline" size="icon" className="flex-shrink-0">
                  <Mic className="w-4 h-4" />
                </Button>
                <Input 
                  placeholder="Ask anything about IELTS..." 
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSend()}
                  className="flex-1"
                />
                <Button onClick={handleSend} className="gap-2">
                  <Send className="w-4 h-4" />
                  Send
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Study Topics */}
          <Card variant="elevated">
            <CardHeader>
              <CardTitle className="text-lg">Popular Topics</CardTitle>
              <CardDescription>Explore guided lessons</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {studyTopics.map((topic, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-3 p-3 rounded-xl bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <topic.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground">{topic.topic}</h4>
                    <p className="text-sm text-muted-foreground">{topic.sessions} sessions</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Tips Card */}
          <Card variant="glass" className="bg-gradient-primary text-primary-foreground">
            <CardContent className="p-6">
              <Sparkles className="w-8 h-8 mb-4 opacity-80" />
              <h3 className="font-bold mb-2">Pro Tip</h3>
              <p className="text-sm opacity-90">
                Practice speaking out loud! The AI tutor can help you with pronunciation and fluency exercises.
              </p>
            </CardContent>
          </Card>

          {/* Session Stats */}
          <Card variant="elevated">
            <CardContent className="p-5">
              <h4 className="font-bold text-foreground mb-4">This Week</h4>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 rounded-xl bg-muted/50">
                  <div className="text-2xl font-extrabold text-foreground">12</div>
                  <div className="text-sm text-muted-foreground">Sessions</div>
                </div>
                <div className="text-center p-3 rounded-xl bg-muted/50">
                  <div className="text-2xl font-extrabold text-foreground">3.5h</div>
                  <div className="text-sm text-muted-foreground">Total Time</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AITutor;
