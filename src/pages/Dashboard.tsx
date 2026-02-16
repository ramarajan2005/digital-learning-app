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
  { name: "Machine Learning Fundamentals", progress: 72, category: "AI/ML", instructor: "Dr. Smith" },
  { name: "Data Structures & Algorithms", progress: 45, category: "CS Core", instructor: "Prof. Johnson" },
  { name: "Business Analytics", progress: 88, category: "Business", instructor: "Dr. Lee" },
  { name: "Cloud Computing", progress: 30, category: "Infrastructure", instructor: "Prof. Davis" },
];

const upcomingTasks = [
  { title: "ML Assignment #4", due: "Tomorrow", type: "Assignment", urgent: true },
  { title: "DSA Quiz - Trees", due: "Feb 18", type: "Quiz", urgent: false },
  { title: "Analytics Project Submission", due: "Feb 20", type: "Project", urgent: false },
  { title: "Cloud Computing Midterm", due: "Feb 25", type: "Exam", urgent: false },
];

const Dashboard = () => {
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-foreground">
            Welcome back, John! 👋
          </h2>
          <p className="text-muted-foreground mt-1">
            You have 3 pending assignments and 1 quiz this week.
          </p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-lg gradient-primary px-4 py-2.5 text-sm font-medium text-primary-foreground shadow-elevated hover:opacity-90 transition-opacity w-fit">
          <Play className="h-4 w-4" />
          Continue Learning
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsCards.map((stat) => (
          <Card key={stat.title} className="shadow-card border-border/50 hover:shadow-elevated transition-shadow duration-300">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                    {stat.title}
                  </p>
                  <p className="text-2xl font-display font-bold text-foreground mt-1">
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                    <ArrowUpRight className="h-3 w-3 text-success" />
                    {stat.change}
                  </p>
                </div>
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.color}`}>
                  <stat.icon className="h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2 shadow-card border-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-foreground">
              Performance Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(234, 62%, 46%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(234, 62%, 46%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 16%, 90%)" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: "hsl(220, 10%, 46%)" }} />
                <YAxis tick={{ fontSize: 12, fill: "hsl(220, 10%, 46%)" }} domain={[60, 100]} />
                <Tooltip
                  contentStyle={{
                    background: "hsl(0, 0%, 100%)",
                    border: "1px solid hsl(220, 16%, 90%)",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="score"
                  stroke="hsl(234, 62%, 46%)"
                  strokeWidth={2}
                  fill="url(#scoreGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card border-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-foreground">
              Weekly Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={weeklyActivity}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 16%, 90%)" />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: "hsl(220, 10%, 46%)" }} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(220, 10%, 46%)" }} />
                <Tooltip
                  contentStyle={{
                    background: "hsl(0, 0%, 100%)",
                    border: "1px solid hsl(220, 16%, 90%)",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="hours" fill="hsl(38, 92%, 55%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Recent Courses */}
        <Card className="shadow-card border-border/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold text-foreground flex items-center justify-between">
              Recent Courses
              <a href="/courses" className="text-xs text-primary font-normal hover:underline">
                View all
              </a>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentCourses.map((course) => (
              <div key={course.name} className="space-y-2">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-foreground">{course.name}</p>
                    <p className="text-xs text-muted-foreground">{course.instructor}</p>
                  </div>
                  <Badge variant="secondary" className="text-[10px] shrink-0">
                    {course.category}
                  </Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Progress value={course.progress} className="h-1.5 flex-1" />
                  <span className="text-xs font-medium text-muted-foreground w-8 text-right">
                    {course.progress}%
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Upcoming Tasks */}
        <Card className="shadow-card border-border/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold text-foreground flex items-center justify-between">
              Upcoming Tasks
              <a href="/assessments" className="text-xs text-primary font-normal hover:underline">
                View all
              </a>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {upcomingTasks.map((task) => (
              <div
                key={task.title}
                className="flex items-center gap-3 rounded-lg bg-secondary/50 p-3"
              >
                <div className={`flex h-8 w-8 items-center justify-center rounded-lg shrink-0 ${
                  task.urgent ? "bg-destructive/10 text-destructive" : "bg-primary/10 text-primary"
                }`}>
                  <ClipboardCheck className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{task.title}</p>
                  <p className="text-xs text-muted-foreground">Due: {task.due}</p>
                </div>
                <Badge
                  variant={task.urgent ? "destructive" : "secondary"}
                  className="text-[10px] shrink-0"
                >
                  {task.type}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
