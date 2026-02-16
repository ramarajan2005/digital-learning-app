import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bell, BookOpen, ClipboardCheck, AlertTriangle, Info, CheckCircle2 } from "lucide-react";

const notifications = [
  {
    id: 1,
    title: "ML Assignment #4 due tomorrow",
    message: "Don't forget to submit your Neural Networks assignment before midnight.",
    time: "2 hours ago",
    type: "urgent",
    read: false,
  },
  {
    id: 2,
    title: "New course material available",
    message: "Prof. Davis uploaded new lecture slides for Cloud Computing - Module 6.",
    time: "5 hours ago",
    type: "info",
    read: false,
  },
  {
    id: 3,
    title: "Quiz score posted",
    message: "Your Sorting Algorithms Quiz score is now available. You scored 45/50.",
    time: "1 day ago",
    type: "success",
    read: false,
  },
  {
    id: 4,
    title: "Performance alert",
    message: "Your Cloud Computing progress is below 35%. Consider allocating more study time.",
    time: "2 days ago",
    type: "warning",
    read: true,
  },
  {
    id: 5,
    title: "New announcement from Dr. Lee",
    message: "The Business Analytics project deadline has been extended to Feb 22.",
    time: "3 days ago",
    type: "info",
    read: true,
  },
  {
    id: 6,
    title: "Badge earned: Fast Learner 🏅",
    message: "Congratulations! You completed 3 modules in one week.",
    time: "4 days ago",
    type: "success",
    read: true,
  },
];

const typeConfig: Record<string, { icon: typeof Bell; color: string }> = {
  urgent: { icon: AlertTriangle, color: "bg-destructive/10 text-destructive" },
  info: { icon: Info, color: "bg-info/10 text-info" },
  success: { icon: CheckCircle2, color: "bg-success/10 text-success" },
  warning: { icon: AlertTriangle, color: "bg-warning/10 text-warning" },
};

const Notifications = () => {
  const unread = notifications.filter((n) => !n.read);
  const read = notifications.filter((n) => n.read);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-display font-bold text-foreground">Notifications</h2>
          <p className="text-muted-foreground mt-1">{unread.length} unread notifications</p>
        </div>
        <button className="text-xs text-primary hover:underline font-medium">
          Mark all as read
        </button>
      </div>

      {unread.length > 0 && (
        <Card className="shadow-card border-border/50">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <span className="flex h-2 w-2 rounded-full bg-primary" />
              New
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {unread.map((n) => {
              const config = typeConfig[n.type];
              return (
                <div key={n.id} className="flex items-start gap-3 rounded-lg bg-primary/[0.03] border border-primary/10 p-3 cursor-pointer hover:bg-primary/[0.06] transition-colors">
                  <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${config.color} shrink-0 mt-0.5`}>
                    <config.icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground">{n.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{n.message}</p>
                    <p className="text-[10px] text-muted-foreground/60 mt-1">{n.time}</p>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      )}

      <Card className="shadow-card border-border/50">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold text-muted-foreground">Earlier</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {read.map((n) => {
            const config = typeConfig[n.type];
            return (
              <div key={n.id} className="flex items-start gap-3 rounded-lg bg-secondary/30 p-3 cursor-pointer hover:bg-secondary/50 transition-colors">
                <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${config.color} shrink-0 mt-0.5 opacity-60`}>
                  <config.icon className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground/70">{n.title}</p>
                  <p className="text-xs text-muted-foreground/70 mt-0.5 line-clamp-2">{n.message}</p>
                  <p className="text-[10px] text-muted-foreground/40 mt-1">{n.time}</p>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
};

export default Notifications;
