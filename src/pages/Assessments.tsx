import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ClipboardCheck, Clock, CheckCircle2, AlertCircle, Timer } from "lucide-react";

const assessments = [
  {
    id: 1,
    title: "ML Assignment #4 - Neural Networks",
    course: "Machine Learning Fundamentals",
    type: "Assignment",
    due: "Feb 17, 2026",
    status: "pending",
    score: null,
    totalPoints: 100,
  },
  {
    id: 2,
    title: "Trees & Graphs Quiz",
    course: "Data Structures & Algorithms",
    type: "Quiz",
    due: "Feb 18, 2026",
    status: "pending",
    score: null,
    totalPoints: 50,
  },
  {
    id: 3,
    title: "Regression Analysis Project",
    course: "Business Analytics",
    type: "Project",
    due: "Feb 20, 2026",
    status: "in_progress",
    score: null,
    totalPoints: 150,
  },
  {
    id: 4,
    title: "Cloud Architecture Midterm",
    course: "Cloud Computing Essentials",
    type: "Exam",
    due: "Feb 25, 2026",
    status: "upcoming",
    score: null,
    totalPoints: 200,
  },
  {
    id: 5,
    title: "Sorting Algorithms Quiz",
    course: "Data Structures & Algorithms",
    type: "Quiz",
    due: "Feb 10, 2026",
    status: "completed",
    score: 45,
    totalPoints: 50,
  },
  {
    id: 6,
    title: "Linear Regression Assignment",
    course: "Machine Learning Fundamentals",
    type: "Assignment",
    due: "Feb 8, 2026",
    status: "completed",
    score: 92,
    totalPoints: 100,
  },
  {
    id: 7,
    title: "Market Analysis Report",
    course: "Business Analytics",
    type: "Project",
    due: "Feb 5, 2026",
    status: "completed",
    score: 138,
    totalPoints: 150,
  },
];

const statusConfig: Record<string, { label: string; variant: "destructive" | "secondary" | "default" | "outline"; icon: typeof Clock }> = {
  pending: { label: "Pending", variant: "destructive", icon: AlertCircle },
  in_progress: { label: "In Progress", variant: "default", icon: Timer },
  upcoming: { label: "Upcoming", variant: "secondary", icon: Clock },
  completed: { label: "Completed", variant: "outline", icon: CheckCircle2 },
};

const Assessments = () => {
  const pending = assessments.filter((a) => a.status !== "completed");
  const completed = assessments.filter((a) => a.status === "completed");

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-display font-bold text-foreground">Assessments</h2>
        <p className="text-muted-foreground mt-1">
          {pending.length} pending · {completed.length} completed
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="shadow-card border-border/50">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
              <AlertCircle className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-display font-bold text-foreground">{pending.length}</p>
              <p className="text-xs text-muted-foreground">Pending</p>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card border-border/50">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-success/10 text-success">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-display font-bold text-foreground">{completed.length}</p>
              <p className="text-xs text-muted-foreground">Completed</p>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card border-border/50">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <ClipboardCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-display font-bold text-foreground">87%</p>
              <p className="text-xs text-muted-foreground">Avg. Score</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Pending */}
      <Card className="shadow-card border-border/50">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold">Pending & Upcoming</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {pending.map((a) => {
            const config = statusConfig[a.status];
            return (
              <div key={a.id} className="flex items-center gap-3 rounded-lg bg-secondary/50 p-3 hover:bg-secondary transition-colors cursor-pointer">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary shrink-0">
                  <config.icon className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{a.title}</p>
                  <p className="text-xs text-muted-foreground">{a.course} · Due {a.due}</p>
                </div>
                <Badge variant={config.variant} className="text-[10px] shrink-0">
                  {config.label}
                </Badge>
                <span className="text-xs text-muted-foreground shrink-0">{a.totalPoints} pts</span>
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Completed */}
      <Card className="shadow-card border-border/50">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold">Completed</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {completed.map((a) => (
            <div key={a.id} className="flex items-center gap-3 rounded-lg bg-secondary/50 p-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-success/10 text-success shrink-0">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{a.title}</p>
                <p className="text-xs text-muted-foreground">{a.course}</p>
              </div>
              <span className="text-sm font-semibold text-foreground">
                {a.score}/{a.totalPoints}
              </span>
              <span className="text-xs text-success font-medium">
                {Math.round((a.score! / a.totalPoints) * 100)}%
              </span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

export default Assessments;
