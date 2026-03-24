import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  BookOpen,
  Users,
  ClipboardCheck,
  TrendingUp,
  Clock,
  Star,
  ArrowUpRight,
  Play,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";

const statsCards = [
  {
    title: "Enrolled Courses",
    value: "12",
    change: "+2 this month",
    icon: BookOpen,
    color: "bg-primary/10 text-primary",
  },
  {
    title: "Completed Quizzes",
    value: "47",
    change: "+8 this week",
    icon: ClipboardCheck,
    color: "bg-success/10 text-success",
  },
  {
    title: "Study Hours",
    value: "128",
    change: "+14 this week",
    icon: Clock,
    color: "bg-info/10 text-info",
  },
  {
    title: "Avg. Score",
    value: "87%",
    change: "+3% improvement",
    icon: TrendingUp,
    color: "bg-accent/10 text-accent",
  },
];

const performanceData = [
  { month: "Sep", score: 72 },
  { month: "Oct", score: 78 },
  { month: "Nov", score: 74 },
  { month: "Dec", score: 82 },
  { month: "Jan", score: 85 },
  { month: "Feb", score: 87 },
];

const weeklyActivity = [
  { day: "Mon", hours: 3.5 },
  { day: "Tue", hours: 2 },
  { day: "Wed", hours: 4.2 },
  { day: "Thu", hours: 1.8 },
  { day: "Fri", hours: 3 },
  { day: "Sat", hours: 5.1 },
  { day: "Sun", hours: 2.5 },
];

const recentCourses = [
  { id: 1, name: "Machine Learning Fundamentals", progress: 72, category: "AI/ML", instructor: "Dr. Smith" },
  { id: 2, name: "Data Structures & Algorithms", progress: 45, category: "CS Core", instructor: "Prof. Johnson" },
  { id: 3, name: "Business Analytics", progress: 88, category: "Business", instructor: "Dr. Lee" },
  { id: 4, name: "Cloud Computing Essentials", progress: 30, category: "Infrastructure", instructor: "Prof. Davis" },
];

const upcomingTasks = [
  { title: "ML Assignment #4", due: "Tomorrow", type: "Assignment", urgent: true },
  { title: "DSA Quiz - Trees", due: "Feb 18", type: "Quiz", urgent: false },
  { title: "Analytics Project Submission", due: "Feb 20", type: "Project", urgent: false },
  { title: "Cloud Computing Midterm", due: "Feb 25", type: "Exam", urgent: false },
];

const recentScores = [
  { course: "Machine Learning Fundamentals", exam: "Midterm Exam", score: 92, maxScore: 100, date: "Feb 10" },
  { course: "Data Structures & Algorithms", exam: "Quiz 3 - Graphs", score: 18, maxScore: 20, date: "Feb 12" },
  { course: "Business Analytics", exam: "Case Study Presentation", score: 85, maxScore: 100, date: "Feb 14" },
  { course: "Cloud Computing Essentials", exam: "AWS Deployment Lab", score: 45, maxScore: 50, date: "Feb 15" },
  { course: "Cybersecurity Principles", exam: "Network Security Quiz", score: 9, maxScore: 10, date: "Feb 16" },
];

const Dashboard = () => {
  const { user, role } = useAuth();
  const [greeting, setGreeting] = useState("Welcome back");

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good morning");
    else if (hour < 18) setGreeting("Good afternoon");
    else setGreeting("Good evening");
  }, []);

  const handleContinueLearning = () => {
    toast.info("Resuming Machine Learning Fundamentals...", {
      description: "Jumping back into Module 4: Neural Networks.",
      icon: <Play className="h-4 w-4" />
    });
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-muted/30 p-6 rounded-2xl border border-border/50 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
        <div className="z-10 relative">
          <h2 className="text-3xl font-display font-bold text-foreground">
            {greeting}, {user?.name?.split(" ")[0] || "ramarajan"}! 👋
          </h2>
          <p className="text-muted-foreground mt-2 text-sm max-w-md">
            You are on a 4-day study streak. You have <span className="font-semibold text-foreground">3 pending assignments</span> and <span className="font-semibold text-foreground">1 quiz</span> this week. Let's get to work!
          </p>
        </div>
        <button
          onClick={handleContinueLearning}
          className="z-10 inline-flex items-center gap-2 rounded-lg gradient-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-elevated hover:scale-[1.02] transition-transform w-fit"
        >
          <Play className="h-4 w-4 fill-current" />
          Continue Learning
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsCards.map((stat) => (
          <Card key={stat.title} className="shadow-card border-border/50 hover:border-primary/20 transition-colors duration-300">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    {stat.title}
                  </p>
                  <p className="text-3xl font-display font-bold text-foreground mt-1">
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
                    <ArrowUpRight className="h-3 w-3 text-success" />
                    {stat.change}
                  </p>
                </div>
                <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${stat.color}`}>
                  <stat.icon className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2 shadow-card border-border/50 overflow-hidden">
          <CardHeader className="pb-4 border-b bg-muted/10">
            <CardTitle className="text-sm font-semibold text-foreground flex items-center justify-between">
              Performance Trend
              <Badge variant="outline" className="text-[10px] bg-background">Last 6 Months</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(234, 62%, 46%)" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="hsl(234, 62%, 46%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 16%, 90%)" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "hsl(220, 10%, 46%)" }} axisLine={false} tickLine={false} dy={10} />
                <YAxis tick={{ fontSize: 12, fill: "hsl(220, 10%, 46%)" }} domain={[60, 100]} axisLine={false} tickLine={false} dx={-10} />
                <Tooltip
                  cursor={{ stroke: 'hsl(234, 62%, 46%)', strokeWidth: 1, strokeDasharray: '3 3' }}
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    fontSize: "12px",
                    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)"
                  }}
                  itemStyle={{ color: "hsl(var(--foreground))", fontWeight: 600 }}
                />
                <Area
                  type="monotone"
                  dataKey="score"
                  stroke="hsl(234, 62%, 46%)"
                  strokeWidth={3}
                  fill="url(#scoreGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card border-border/50 overflow-hidden">
          <CardHeader className="pb-4 border-b bg-muted/10">
            <CardTitle className="text-sm font-semibold text-foreground">
              Weekly Activity
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={weeklyActivity}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 16%, 90%)" vertical={false} />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: "hsl(220, 10%, 46%)" }} axisLine={false} tickLine={false} dy={10} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(220, 10%, 46%)" }} axisLine={false} tickLine={false} dx={-10} />
                <Tooltip
                  cursor={{ fill: 'hsl(220, 16%, 90%)', opacity: 0.4 }}
                  contentStyle={{
                    background: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="hours" fill="hsl(38, 92%, 55%)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Recent Courses */}
        <Card className="shadow-card border-border/50 overflow-hidden">
          <CardHeader className="pb-3 bg-muted/10 border-b">
            <CardTitle className="text-sm font-semibold text-foreground flex items-center justify-between">
              Recent Courses
              <Link to="/courses" className="text-xs text-primary font-medium hover:underline flex items-center gap-1">
                View catalog <ArrowUpRight className="h-3 w-3" />
              </Link>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border">
              {recentCourses.map((course) => (
                <Link to={`/course/${course.id}`} key={course.name} className="block group hover:bg-muted/10 transition-colors p-4">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-1">{course.name}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{course.instructor}</p>
                      </div>
                      <Badge variant="outline" className="text-[10px] shrink-0 bg-background">
                        {course.category}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-3">
                      <Progress value={course.progress} className="h-1.5 flex-1" />
                      <span className="text-xs font-semibold text-foreground w-8 text-right">
                        {course.progress}%
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Tasks */}
        {role !== "faculty" && (
          <Card className="shadow-card border-border/50 overflow-hidden">
            <CardHeader className="pb-3 bg-muted/10 border-b">
              <CardTitle className="text-sm font-semibold text-foreground flex items-center justify-between">
                Upcoming Tasks
                <Link to="/assessments" className="text-xs text-primary font-medium hover:underline flex items-center gap-1">
                  View tracker <ArrowUpRight className="h-3 w-3" />
                </Link>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-border">
                {upcomingTasks.map((task) => (
                  <div
                    key={task.title}
                    className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 hover:bg-muted/10 transition-colors"
                  >
                    <div className="flex items-center gap-4 flex-1">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-xl shrink-0 border ${task.urgent ? "bg-destructive/5 border-destructive/20 text-destructive" : "bg-primary/5 border-primary/20 text-primary"}`}>
                        <ClipboardCheck className="h-5 w-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-foreground truncate">{task.title}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant={task.urgent ? "destructive" : "secondary"} className="text-[10px] px-1.5 py-0 h-4">
                            {task.type}
                          </Badge>
                          <span className="text-xs text-muted-foreground whitespace-nowrap">Due: {task.due}</span>
                        </div>
                      </div>
                    </div>
                    {task.urgent && (
                      <button className="text-xs font-medium text-destructive hover:bg-destructive/10 px-3 py-1.5 rounded-md transition-colors w-full sm:w-auto text-center border border-destructive/20">
                        Start Now
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Score Summary Table */}
      {role !== "faculty" && (
        <Card className="shadow-card border-border/50 overflow-hidden mt-6">
          <CardHeader className="pb-3 bg-muted/10 border-b">
            <CardTitle className="text-sm font-semibold text-foreground flex items-center justify-between">
              Recent Scores
              <Link to="/assessments" className="text-xs text-primary font-medium hover:underline flex items-center gap-1">
                View all results <ArrowUpRight className="h-3 w-3" />
              </Link>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-muted/10 text-xs uppercase text-muted-foreground">
                  <tr>
                    <th scope="col" className="px-6 py-3 font-medium">Course</th>
                    <th scope="col" className="px-6 py-3 font-medium">Assessment</th>
                    <th scope="col" className="px-6 py-3 font-medium">Date</th>
                    <th scope="col" className="px-6 py-3 font-medium text-right">Score</th>
                    <th scope="col" className="px-6 py-3 font-medium text-right">Percentage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {recentScores.map((item, idx) => {
                    const percentage = Math.round((item.score / item.maxScore) * 100);
                    let scoreColor = "text-success";
                    if (percentage < 60) scoreColor = "text-destructive";
                    else if (percentage < 80) scoreColor = "text-warning";

                    return (
                      <tr key={idx} className="hover:bg-muted/5 transition-colors">
                        <td className="px-6 py-4 font-medium text-foreground">{item.course}</td>
                        <td className="px-6 py-4 text-muted-foreground">{item.exam}</td>
                        <td className="px-6 py-4 text-muted-foreground">{item.date}</td>
                        <td className={`px-6 py-4 text-right font-medium ${scoreColor}`}>
                          {item.score} <span className="text-muted-foreground font-normal">/ {item.maxScore}</span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <Badge variant={percentage >= 80 ? "default" : percentage >= 60 ? "secondary" : "destructive"} className="font-semibold">
                            {percentage}%
                          </Badge>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Dashboard;
