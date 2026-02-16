import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { TrendingUp, Target, Award, BookOpen } from "lucide-react";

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
      <div>
        <h2 className="text-2xl font-display font-bold text-foreground">Analytics</h2>
        <p className="text-muted-foreground mt-1">Your learning performance insights</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: TrendingUp, label: "GPA Equivalent", value: "3.7", color: "bg-primary/10 text-primary" },
          { icon: Target, label: "Goals Completed", value: "8/12", color: "bg-success/10 text-success" },
          { icon: Award, label: "Badges Earned", value: "14", color: "bg-accent/10 text-accent" },
          { icon: BookOpen, label: "Courses Done", value: "5", color: "bg-info/10 text-info" },
        ].map((s) => (
          <Card key={s.label} className="shadow-card border-border/50">
            <CardContent className="p-4 flex items-center gap-3">
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${s.color} shrink-0`}>
                <s.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xl font-display font-bold text-foreground">{s.value}</p>
                <p className="text-[11px] text-muted-foreground">{s.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="shadow-card border-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Score Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={monthlyProgress}>
                <defs>
                  <linearGradient id="aGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(234, 62%, 46%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(234, 62%, 46%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 16%, 90%)" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "hsl(220, 10%, 46%)" }} />
                <YAxis domain={[60, 100]} tick={{ fontSize: 11, fill: "hsl(220, 10%, 46%)" }} />
                <Tooltip contentStyle={{ borderRadius: "8px", fontSize: "12px", border: "1px solid hsl(220,16%,90%)" }} />
                <Area type="monotone" dataKey="score" stroke="hsl(234, 62%, 46%)" strokeWidth={2} fill="url(#aGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card border-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Course Distribution</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={courseDistribution} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={4} dataKey="value">
                  {courseDistribution.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: "8px", fontSize: "12px", border: "1px solid hsl(220,16%,90%)" }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
          <div className="flex flex-wrap gap-3 px-6 pb-4 justify-center">
            {courseDistribution.map((c) => (
              <div key={c.name} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <span className="h-2 w-2 rounded-full" style={{ background: c.color }} />
                {c.name}
              </div>
            ))}
          </div>
        </Card>

        <Card className="shadow-card border-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Skills Assessment</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <RadarChart data={skillRadar}>
                <PolarGrid stroke="hsl(220, 16%, 90%)" />
                <PolarAngleAxis dataKey="skill" tick={{ fontSize: 10, fill: "hsl(220, 10%, 46%)" }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 9, fill: "hsl(220, 10%, 46%)" }} />
                <Radar dataKey="level" stroke="hsl(234, 62%, 46%)" fill="hsl(234, 62%, 46%)" fillOpacity={0.2} />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card border-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold">Subject-wise Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={subjectScores}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 16%, 90%)" />
                <XAxis dataKey="subject" tick={{ fontSize: 11, fill: "hsl(220, 10%, 46%)" }} />
                <YAxis domain={[60, 100]} tick={{ fontSize: 11, fill: "hsl(220, 10%, 46%)" }} />
                <Tooltip contentStyle={{ borderRadius: "8px", fontSize: "12px", border: "1px solid hsl(220,16%,90%)" }} />
                <Bar dataKey="score" fill="hsl(38, 92%, 55%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;
