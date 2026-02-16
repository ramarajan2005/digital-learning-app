import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Users,
  BookOpen,
  TrendingUp,
  AlertTriangle,
  Search,
  ArrowUpRight,
  GraduationCap,
  ClipboardCheck,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const facultyStats = [
  { title: "Total Students", value: "248", change: "+12 new", icon: Users, color: "bg-primary/10 text-primary" },
  { title: "Active Courses", value: "6", change: "2 ongoing", icon: BookOpen, color: "bg-info/10 text-info" },
  { title: "Avg. Class Score", value: "76%", change: "+4% vs last sem", icon: TrendingUp, color: "bg-success/10 text-success" },
  { title: "At-Risk Students", value: "18", change: "Need attention", icon: AlertTriangle, color: "bg-destructive/10 text-destructive" },
];

const students = [
  { id: 1, name: "Alice Johnson", email: "alice@uni.edu", course: "Machine Learning", department: "CS", year: "3rd", score: 92, status: "Excellent", attendance: 96 },
  { id: 2, name: "Bob Williams", email: "bob@uni.edu", course: "Data Structures", department: "CS", year: "2nd", score: 78, status: "Good", attendance: 88 },
  { id: 3, name: "Clara Davis", email: "clara@uni.edu", course: "Business Analytics", department: "Business", year: "3rd", score: 85, status: "Good", attendance: 92 },
  { id: 4, name: "David Lee", email: "david@uni.edu", course: "Cloud Computing", department: "CS", year: "4th", score: 45, status: "At Risk", attendance: 62 },
  { id: 5, name: "Eva Martinez", email: "eva@uni.edu", course: "Machine Learning", department: "CS", year: "3rd", score: 88, status: "Excellent", attendance: 94 },
  { id: 6, name: "Frank Chen", email: "frank@uni.edu", course: "Data Structures", department: "CS", year: "2nd", score: 52, status: "At Risk", attendance: 70 },
  { id: 7, name: "Grace Kim", email: "grace@uni.edu", course: "Business Analytics", department: "Business", year: "3rd", score: 91, status: "Excellent", attendance: 98 },
  { id: 8, name: "Henry Patel", email: "henry@uni.edu", course: "Cloud Computing", department: "CS", year: "4th", score: 67, status: "Average", attendance: 80 },
  { id: 9, name: "Iris Thompson", email: "iris@uni.edu", course: "Machine Learning", department: "CS", year: "3rd", score: 73, status: "Average", attendance: 84 },
  { id: 10, name: "Jake Robinson", email: "jake@uni.edu", course: "Business Analytics", department: "Business", year: "2nd", score: 58, status: "At Risk", attendance: 68 },
];

const coursePerformance = [
  { course: "ML", avg: 84, students: 65 },
  { course: "DSA", avg: 72, students: 80 },
  { course: "BA", avg: 78, students: 55 },
  { course: "Cloud", avg: 68, students: 48 },
];

const statusDistribution = [
  { name: "Excellent", value: 35, color: "hsl(152, 60%, 42%)" },
  { name: "Good", value: 40, color: "hsl(210, 80%, 52%)" },
  { name: "Average", value: 15, color: "hsl(38, 92%, 55%)" },
  { name: "At Risk", value: 10, color: "hsl(0, 72%, 51%)" },
];

const statusColor = (status: string) => {
  switch (status) {
    case "Excellent": return "bg-success/10 text-success border-success/20";
    case "Good": return "bg-info/10 text-info border-info/20";
    case "Average": return "bg-accent/10 text-accent border-accent/20";
    case "At Risk": return "bg-destructive/10 text-destructive border-destructive/20";
    default: return "bg-muted text-muted-foreground";
  }
};

const FacultyDashboard = () => {
  const [search, setSearch] = useState("");
  const [courseFilter, setCourseFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [yearFilter, setYearFilter] = useState("all");
  const [departmentFilter, setDepartmentFilter] = useState("all");

  const filtered = students.filter((s) => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.email.toLowerCase().includes(search.toLowerCase());
    const matchCourse = courseFilter === "all" || s.course === courseFilter;
    const matchStatus = statusFilter === "all" || s.status === statusFilter;
    const matchYear = yearFilter === "all" || s.year === yearFilter;
    const matchDept = departmentFilter === "all" || s.department === departmentFilter;
    return matchSearch && matchCourse && matchStatus && matchYear && matchDept;
  });

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div>
        <h2 className="text-2xl font-display font-bold text-foreground">Faculty Dashboard</h2>
        <p className="text-muted-foreground mt-1">Overview of student performance and course analytics.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {facultyStats.map((stat) => (
          <Card key={stat.title} className="shadow-card border-border/50 hover:shadow-elevated transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{stat.title}</p>
                  <p className="text-2xl font-display font-bold text-foreground mt-1">{stat.value}</p>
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

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2 shadow-card border-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-foreground">Course-wise Average Scores</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={coursePerformance}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 16%, 90%)" />
                <XAxis dataKey="course" tick={{ fontSize: 12, fill: "hsl(220, 10%, 46%)" }} />
                <YAxis tick={{ fontSize: 12, fill: "hsl(220, 10%, 46%)" }} domain={[0, 100]} />
                <Tooltip contentStyle={{ background: "hsl(0, 0%, 100%)", border: "1px solid hsl(220, 16%, 90%)", borderRadius: "8px", fontSize: "12px" }} />
                <Bar dataKey="avg" fill="hsl(234, 62%, 46%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-card border-border/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-semibold text-foreground">Student Status Distribution</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={statusDistribution} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false} fontSize={10}>
                  {statusDistribution.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: "hsl(0, 0%, 100%)", border: "1px solid hsl(220, 16%, 90%)", borderRadius: "8px", fontSize: "12px" }} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Student Table */}
      <Card className="shadow-card border-border/50">
        <CardHeader className="pb-4">
          <CardTitle className="text-sm font-semibold text-foreground flex items-center gap-2">
            <GraduationCap className="h-4 w-4" />
            Student Management
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="flex flex-wrap gap-3 mb-5">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search by name or email..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
            </div>
            <Select value={courseFilter} onValueChange={setCourseFilter}>
              <SelectTrigger className="w-[160px]"><SelectValue placeholder="Course" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Courses</SelectItem>
                <SelectItem value="Machine Learning">Machine Learning</SelectItem>
                <SelectItem value="Data Structures">Data Structures</SelectItem>
                <SelectItem value="Business Analytics">Business Analytics</SelectItem>
                <SelectItem value="Cloud Computing">Cloud Computing</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-[140px]"><SelectValue placeholder="Status" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Excellent">Excellent</SelectItem>
                <SelectItem value="Good">Good</SelectItem>
                <SelectItem value="Average">Average</SelectItem>
                <SelectItem value="At Risk">At Risk</SelectItem>
              </SelectContent>
            </Select>
            <Select value={yearFilter} onValueChange={setYearFilter}>
              <SelectTrigger className="w-[120px]"><SelectValue placeholder="Year" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Years</SelectItem>
                <SelectItem value="2nd">2nd Year</SelectItem>
                <SelectItem value="3rd">3rd Year</SelectItem>
                <SelectItem value="4th">4th Year</SelectItem>
              </SelectContent>
            </Select>
            <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
              <SelectTrigger className="w-[140px]"><SelectValue placeholder="Dept" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Depts</SelectItem>
                <SelectItem value="CS">CS</SelectItem>
                <SelectItem value="Business">Business</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Results count */}
          <p className="text-xs text-muted-foreground mb-3">Showing {filtered.length} of {students.length} students</p>

          {/* Table */}
          <div className="rounded-lg border border-border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-secondary/50">
                  <TableHead className="text-xs font-semibold">Name</TableHead>
                  <TableHead className="text-xs font-semibold">Course</TableHead>
                  <TableHead className="text-xs font-semibold">Dept</TableHead>
                  <TableHead className="text-xs font-semibold">Year</TableHead>
                  <TableHead className="text-xs font-semibold">Score</TableHead>
                  <TableHead className="text-xs font-semibold">Attendance</TableHead>
                  <TableHead className="text-xs font-semibold">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((s) => (
                  <TableRow key={s.id} className="hover:bg-secondary/30">
                    <TableCell>
                      <div>
                        <p className="text-sm font-medium text-foreground">{s.name}</p>
                        <p className="text-xs text-muted-foreground">{s.email}</p>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-foreground">{s.course}</TableCell>
                    <TableCell className="text-sm text-foreground">{s.department}</TableCell>
                    <TableCell className="text-sm text-foreground">{s.year}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={s.score} className="h-1.5 w-16" />
                        <span className="text-sm font-medium text-foreground">{s.score}%</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-foreground">{s.attendance}%</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`text-[10px] ${statusColor(s.status)}`}>
                        {s.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
                {filtered.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8 text-muted-foreground text-sm">
                      No students match your filters.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default FacultyDashboard;
