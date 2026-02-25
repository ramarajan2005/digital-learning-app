import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from "recharts";
import { TrendingUp, Target, Award, BookOpen, Activity, Zap } from "lucide-react";

const monthlyProgress = [
  { month: "Sep", score: 72, hours: 18 },
  { month: "Oct", score: 78, hours: 22 },
  { month: "Nov", score: 74, hours: 20 },
  { month: "Dec", score: 82, hours: 28 },
  { month: "Jan", score: 85, hours: 32 },
  { month: "Feb", score: 87, hours: 30 },
];

const courseDistribution = [
  { name: "AI/ML", value: 30, color: "hsl(234, 62%, 46%)" },
  { name: "CS Core", value: 25, color: "hsl(38, 92%, 55%)" },
  { name: "Business", value: 20, color: "hsl(152, 60%, 42%)" },
  { name: "Web Dev", value: 15, color: "hsl(210, 80%, 52%)" },
  { name: "Other", value: 10, color: "hsl(220, 10%, 46%)" },
];

const skillRadar = [
  { skill: "Problem Solving", level: 85 },
  { skill: "Critical Thinking", level: 78 },
  { skill: "Communication", level: 72 },
  { skill: "Technical", level: 90 },
  { skill: "Teamwork", level: 80 },
  { skill: "Creativity", level: 68 },
];

const subjectScores = [
  { subject: "ML", score: 87 },
  { subject: "DSA", score: 82 },
  { subject: "Analytics", score: 91 },
  { subject: "Cloud", score: 76 },
  { subject: "Security", score: 80 },
  { subject: "React", score: 88 },
];

const Analytics = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-display font-bold text-foreground">Analytics</h2>
          <p className="text-muted-foreground mt-1 text-sm">Monitor your learning performance, skill development, and goals.</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="px-3 py-1 font-medium bg-primary/10 text-primary border-primary/20"><Activity className="w-3.5 h-3.5 mr-1" /> Term GPA: 3.7</Badge>
          <Badge variant="secondary" className="px-3 py-1 font-medium bg-success/10 text-success border-success/20"><Zap className="w-3.5 h-3.5 mr-1" /> On Track</Badge>
        </div>
      </div>

      {/* Summary Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: TrendingUp, label: "GPA Equivalent", value: "3.7", color: "bg-primary/10 text-primary border-primary/20" },
          { icon: Target, label: "Goals Completed", value: "8/12", color: "bg-success/10 text-success border-success/20" },
          { icon: Award, label: "Badges Earned", value: "14", color: "bg-accent/10 text-accent border-accent/20" },
          { icon: BookOpen, label: "Courses Done", value: "5", color: "bg-info/10 text-info border-info/20" },
        ].map((s) => (
          <Card key={s.label} className="shadow-sm border-border/50 hover:shadow-md transition-shadow">
            <CardContent className="p-5 flex items-center gap-4">
              <div className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${s.color} shrink-0`}>
                <s.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-2xl font-display font-bold text-foreground leading-tight">{s.value}</p>
                <p className="text-xs font-medium text-muted-foreground mt-0.5">{s.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Charts Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Main Progression Area */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="shadow-sm border-border/50 overflow-hidden">
            <CardHeader className="pb-4 border-b bg-muted/10">
              <CardTitle className="text-base font-semibold text-foreground">Cumulative Grade Trend</CardTitle>
              <CardDescription>Your running average score over the current academic year.</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={monthlyProgress}>
                  <defs>
                    <linearGradient id="aGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(234, 62%, 46%)" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="hsl(234, 62%, 46%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 16%, 90%)" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: "hsl(220, 10%, 46%)" }} axisLine={false} tickLine={false} dy={10} />
                  <YAxis domain={[60, 100]} tick={{ fontSize: 12, fill: "hsl(220, 10%, 46%)" }} axisLine={false} tickLine={false} dx={-10} />
                  <Tooltip
                    cursor={{ stroke: 'hsl(234, 62%, 46%)', strokeWidth: 1, strokeDasharray: '3 3' }}
                    contentStyle={{ borderRadius: "8px", fontSize: "12px", border: "1px solid hsl(var(--border))", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}
                    itemStyle={{ color: "hsl(var(--foreground))", fontWeight: 600 }}
                  />
                  <Area type="monotone" dataKey="score" stroke="hsl(234, 62%, 46%)" strokeWidth={3} fill="url(#aGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="shadow-sm border-border/50 overflow-hidden">
              <CardHeader className="pb-4 border-b bg-muted/10">
                <CardTitle className="text-sm font-semibold text-foreground">Credits Distribution</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center justify-center pt-6 pb-2">
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie data={courseDistribution} cx="50%" cy="50%" innerRadius={60} outerRadius={85} paddingAngle={5} dataKey="value" stroke="none">
                      {courseDistribution.map((entry, i) => (
                        <Cell key={i} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ borderRadius: "8px", fontSize: "12px", border: "1px solid hsl(var(--border))", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}
                      itemStyle={{ color: "hsl(var(--foreground))", fontWeight: 600 }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex flex-wrap gap-x-4 gap-y-2 px-2 pb-4 justify-center mt-2">
                  {courseDistribution.map((c) => (
                    <div key={c.name} className="flex items-center gap-1.5 text-xs font-medium text-foreground">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.color }} />
                      {c.name}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-sm border-border/50 overflow-hidden">
              <CardHeader className="pb-4 border-b bg-muted/10">
                <CardTitle className="text-sm font-semibold text-foreground">Aptitude Profile</CardTitle>
              </CardHeader>
              <CardContent className="pt-6">
                <ResponsiveContainer width="100%" height={260}>
                  <RadarChart data={skillRadar}>
                    <PolarGrid stroke="hsl(220, 16%, 90%)" />
                    <PolarAngleAxis dataKey="skill" tick={{ fontSize: 10, fill: "hsl(220, 10%, 46%)", fontWeight: 500 }} />
                    <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                    <Tooltip
                      contentStyle={{ borderRadius: "8px", fontSize: "12px", border: "1px solid hsl(var(--border))", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}
                      itemStyle={{ color: "hsl(var(--foreground))", fontWeight: 600 }}
                    />
                    <Radar dataKey="level" stroke="hsl(234, 62%, 46%)" fill="hsl(234, 62%, 46%)" fillOpacity={0.25} strokeWidth={2} />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Sidebar Subject Breakdown */}
        <Card className="shadow-sm border-border/50 overflow-hidden lg:h-[max-content]">
          <CardHeader className="pb-4 border-b bg-muted/10">
            <CardTitle className="text-base font-semibold text-foreground">Subject Leaderboard</CardTitle>
            <CardDescription>Highest scoring areas this term</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="space-y-6">
              {subjectScores.sort((a, b) => b.score - a.score).map((subject, index) => (
                <div key={subject.subject} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-foreground flex items-center gap-2">
                      <span className="text-muted-foreground font-mono text-xs w-3">{index + 1}.</span>
                      {subject.subject}
                    </span>
                    <Badge variant="secondary" className="font-mono text-xs">{subject.score}%</Badge>
                  </div>
                  <div className="relative h-2 w-full overflow-hidden rounded-full bg-secondary">
                    <div
                      className="h-full bg-primary transition-all duration-1000 ease-out"
                      style={{ width: `${subject.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
};

export default Analytics;
