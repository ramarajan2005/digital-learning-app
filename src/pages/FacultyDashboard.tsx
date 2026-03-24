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
  Megaphone,
  CheckCircle,
  TrendingDown,
  FlaskConical,
  Send,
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
import { toast } from "sonner";
import { students } from "@/data/mockStudents";





const courseMap = new Map<string, { totalScore: number, count: number }>();
students.forEach(s => {
  if (!courseMap.has(s.course)) {
    courseMap.set(s.course, { totalScore: 0, count: 0 });
  }
  const data = courseMap.get(s.course)!;
  data.totalScore += s.score;
  data.count += 1;
});

const coursePerformance = Array.from(courseMap.entries()).map(([course, data]) => {
  const shortName = course.split(' ').map(w => w[0]).join('');
  return {
    course: shortName,
    fullName: course,
    avg: Math.round(data.totalScore / data.count),
    students: data.count
  };
});

const statusCounts = { "Excellent": 0, "Good": 0, "Average": 0, "At Risk": 0 };
students.forEach(s => {
  if (s.status in statusCounts) {
    statusCounts[s.status as keyof typeof statusCounts]++;
  }
});

const statusDistribution = [
  { name: "Excellent", value: statusCounts["Excellent"], color: "hsl(152, 60%, 42%)" },
  { name: "Good", value: statusCounts["Good"], color: "hsl(210, 80%, 52%)" },
  { name: "Average", value: statusCounts["Average"], color: "hsl(38, 92%, 55%)" },
  { name: "At Risk", value: statusCounts["At Risk"], color: "hsl(0, 72%, 51%)" },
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
  const [minScore, setMinScore] = useState("");
  const [maxScore, setMaxScore] = useState("");
  const [minAttendance, setMinAttendance] = useState("");
  const [maxAttendance, setMaxAttendance] = useState("");

  const [actionRequests, setActionRequests] = useState([
    {
      id: 1,
      initials: "MA",
      name: "Marc Andreessen",
      desc: "Extension request for Assignment #4",
      type: "approval",
      colorClass: "bg-accent/20 text-accent"
    },
    {
      id: 2,
      initials: "SJ",
      name: "Sarah Jenkins",
      desc: "Medical Leave Approval (Mar 10-14)",
      type: "approval",
      colorClass: "bg-info/20 text-info"
    },
    {
      id: 3,
      initials: "GT",
      name: "Grade Roster",
      desc: "Submit midterm grades to registrar",
      type: "execute",
      colorClass: "bg-primary/20 text-primary"
    }
  ]);

  const handleApprove = (id: number) => {
    setActionRequests(prev => prev.filter(req => req.id !== id));
    toast.success("Request approved successfully");
  };

  const handleDeny = (id: number) => {
    setActionRequests(prev => prev.filter(req => req.id !== id));
    toast.info("Request denied");
  };

  const handleExecute = (id: number) => {
    setActionRequests(prev => prev.filter(req => req.id !== id));
    toast.success("Action executed successfully");
  };

  const [announcementCourse, setAnnouncementCourse] = useState("Machine Learning");
  const [announcementMsg, setAnnouncementMsg] = useState("");

  const handlePostAnnouncement = () => {
    if (!announcementMsg.trim()) {
      toast.error("Please enter an announcement message.");
      return;
    }
    toast.success(`Announcement posted to ${announcementCourse} students`);
    setAnnouncementMsg("");
  };

  const [researchProjects, setResearchProjects] = useState([
    {
      id: 1,
      title: "NSF AI Grant Proposal",
      status: "Due in 14 days",
      progress: 80,
      colorClass: "bg-accent",
      statusClass: "text-muted-foreground"
    },
    {
      id: 2,
      title: "IEEE Conference Paper",
      status: "Revisions Needed",
      progress: 95,
      colorClass: "bg-warning",
      statusClass: "text-warning"
    }
  ]);

  const handleAddProject = () => {
    const newProject = {
      id: Date.now(),
      title: "New Research Grant",
      status: "Just Started",
      progress: 10,
      colorClass: "bg-primary",
      statusClass: "text-primary"
    };
    setResearchProjects([...researchProjects, newProject]);
    toast.success("New project tracker added");
  };

  const atRiskCount = students.filter(s => s.status === "At Risk").length.toString();
  const activeCoursesCount = new Set(students.map(s => s.course)).size.toString();

  const facultyStats = [
    { title: "Total Students", value: students.length.toString(), change: "+42 new", icon: Users, color: "bg-primary/10 text-primary" },
    { title: "Active Courses", value: activeCoursesCount, change: "2 ongoing", icon: BookOpen, color: "bg-info/10 text-info" },
    { title: "Avg. Class Score", value: "76%", change: "+4% vs last sem", icon: TrendingUp, color: "bg-success/10 text-success" },
    { title: "At-Risk Students", value: atRiskCount, change: "Need attention", icon: AlertTriangle, color: "bg-destructive/10 text-destructive" },
  ];

  const filtered = students.filter((s) => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.email.toLowerCase().includes(search.toLowerCase());
    const matchCourse = courseFilter === "all" || s.course === courseFilter;
    const matchStatus = statusFilter === "all" || s.status === statusFilter;
    const matchYear = yearFilter === "all" || s.year === yearFilter;
    const matchDept = departmentFilter === "all" || s.department === departmentFilter;
    const matchMinScore = minScore === "" || s.score >= parseInt(minScore);
    const matchMaxScore = maxScore === "" || s.score <= parseInt(maxScore);
    const matchMinAttendance = minAttendance === "" || s.attendance >= parseInt(minAttendance);
    const matchMaxAttendance = maxAttendance === "" || s.attendance <= parseInt(maxAttendance);
    return matchSearch && matchCourse && matchStatus && matchYear && matchDept && matchMinScore && matchMaxScore && matchMinAttendance && matchMaxAttendance;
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
          <Card
            key={stat.title}
            className={`shadow-card border-border/50 hover:shadow-elevated transition-shadow ${stat.title === "At-Risk Students" ? "cursor-pointer hover:border-destructive/50 focus:ring-2 focus:ring-destructive focus:outline-none" : ""}`}
            onClick={() => {
              if (stat.title === "At-Risk Students") {
                setStatusFilter("At Risk");
                document.getElementById("student-management")?.scrollIntoView({ behavior: "smooth" });
              }
            }}
            tabIndex={stat.title === "At-Risk Students" ? 0 : -1}
          >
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Schedule Panel */}
        <Card className="shadow-card border-border/50 bg-gradient-to-br from-background to-secondary/10">
          <CardHeader className="pb-3 border-b border-border/50">
            <CardTitle className="text-sm font-semibold text-foreground flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-primary" />
              Today's Schedule & Classes
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-16 shrink-0 text-right">
                <span className="text-sm font-semibold block text-foreground">09:00</span>
                <span className="text-xs text-muted-foreground uppercase">AM</span>
              </div>
              <div className="border-l-2 border-primary pl-4 py-1">
                <p className="font-medium text-sm text-foreground">Machine Learning 101</p>
                <p className="text-xs text-muted-foreground">Lecture Hall A • 120 Students</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-16 shrink-0 text-right">
                <span className="text-sm font-semibold block text-foreground">11:30</span>
                <span className="text-xs text-muted-foreground uppercase">AM</span>
              </div>
              <div className="border-l-2 border-info pl-4 py-1">
                <p className="font-medium text-sm text-foreground">Faculty Meeting</p>
                <p className="text-xs text-muted-foreground">Conference Room 3B</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-16 shrink-0 text-right">
                <span className="text-sm font-semibold block text-foreground">02:00</span>
                <span className="text-xs text-muted-foreground uppercase">PM</span>
              </div>
              <div className="border-l-2 border-success pl-4 py-1">
                <p className="font-medium text-sm text-foreground">Office Hours</p>
                <p className="text-xs text-muted-foreground">Room 402 • Open to all</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Required Panel */}
        <Card className="shadow-card border-border/50 bg-gradient-to-br from-background to-destructive/5">
          <CardHeader className="pb-3 border-b border-border/50">
            <CardTitle className="text-sm font-semibold text-foreground flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-destructive" />
              Needs Action / Requests
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 space-y-4">
            {actionRequests.length > 0 ? (
              actionRequests.map((req) => (
                <div key={req.id} className="flex items-center justify-between p-3 rounded-lg border border-border bg-card">
                  <div className="flex items-center gap-3">
                    <div className={`h-8 w-8 rounded-full flex items-center justify-center font-bold text-xs ${req.colorClass}`}>{req.initials}</div>
                    <div>
                      <p className="text-sm font-medium">{req.name}</p>
                      <p className="text-xs text-muted-foreground">{req.desc}</p>
                    </div>
                  </div>
                  {req.type === "approval" ? (
                    <div className="flex gap-2">
                      <button onClick={() => handleApprove(req.id)} className="text-xs bg-success/10 text-success hover:bg-success/20 px-2 py-1 rounded font-medium transition-colors">Approve</button>
                      <button onClick={() => handleDeny(req.id)} className="text-xs bg-destructive/10 text-destructive hover:bg-destructive/20 px-2 py-1 rounded font-medium transition-colors">Deny</button>
                    </div>
                  ) : (
                    <button onClick={() => handleExecute(req.id)} className="text-xs bg-primary text-primary-foreground hover:brightness-110 px-3 py-1 rounded font-medium transition-colors flex items-center gap-1">
                      <ClipboardCheck className="w-3 h-3" /> Execute
                    </button>
                  )}
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center p-6 text-center bg-card rounded-lg border border-border border-dashed">
                <CheckCircle className="h-8 w-8 text-success mb-2 opacity-80" />
                <p className="text-sm font-medium">All caught up!</p>
                <p className="text-xs text-muted-foreground mt-1">No pending requests or actions.</p>
              </div>
            )}
          </CardContent>
        </Card>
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

      {/* Additional Faculty Tools */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Quick Grading Queue */}
        <Card className="shadow-card border-border/50">
          <CardHeader className="pb-3 border-b border-border/50">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-primary" />
              Quick Grading Queue
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 space-y-3">
            {[
              { title: "Midterm Exam", course: "Data Structures", count: 12, time: "2 hrs ago" },
              { title: "Assignment #4", course: "Machine Learning", count: 45, time: "1 day ago" },
              { title: "Final Project Repo", course: "Software Engineering", count: 8, time: "3 days ago" },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/30 transition-colors">
                <div>
                  <p className="text-sm font-medium">{item.title}</p>
                  <p className="text-xs text-muted-foreground">{item.course} • {item.time}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="secondary" className="text-xs">{item.count} pending</Badge>
                  <button className="text-primary hover:underline text-xs font-medium">Grade</button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Post Announcement */}
        <Card className="shadow-card border-border/50">
          <CardHeader className="pb-3 border-b border-border/50">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Megaphone className="h-4 w-4 text-info" />
              Post Course Announcement
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 flex flex-col h-[calc(100%-3rem)]">
            <Select value={announcementCourse} onValueChange={setAnnouncementCourse}>
              <SelectTrigger className="w-full mb-3 h-8 text-sm"><SelectValue placeholder="Select Course" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Machine Learning">Machine Learning 101</SelectItem>
                <SelectItem value="Data Structures">Data Structures & Algo</SelectItem>
              </SelectContent>
            </Select>
            <textarea
              className="flex-1 min-h-[80px] w-full resize-none rounded-md border border-border bg-background p-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
              placeholder="Write your announcement here..."
              value={announcementMsg}
              onChange={(e) => setAnnouncementMsg(e.target.value)}
            />
            <div className="flex justify-end mt-3">
              <button
                onClick={handlePostAnnouncement}
                className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-1.5 rounded-md text-sm font-medium hover:brightness-110 transition-colors"
              >
                <Send className="h-3 w-3" /> Post
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Attendance Anomalies */}
        <Card className="shadow-card border-border/50">
          <CardHeader className="pb-3 border-b border-border/50">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <TrendingDown className="h-4 w-4 text-destructive" />
              Attendance Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 space-y-3">
            {[
              { name: "John Doe", drop: "15%", recent: "Missed last 3 classes" },
              { name: "Alice Smith", drop: "22%", recent: "Has not logged in for 5 days" },
            ].map((student, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-destructive/5 border border-destructive/20">
                <div>
                  <p className="text-sm font-medium text-foreground">{student.name}</p>
                  <p className="text-xs text-muted-foreground">{student.recent}</p>
                </div>
                <div className="text-right">
                  <Badge variant="destructive" className="ml-auto flex shrink-0">-{student.drop}</Badge>
                  <button className="text-xs text-primary font-medium mt-1 hover:underline">Message</button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Research / Grant Tracking */}
        <Card className="shadow-card border-border/50 bg-gradient-to-br from-background to-accent/5">
          <CardHeader className="pb-3 border-b border-border/50">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <FlaskConical className="h-4 w-4 text-accent" />
              Research & Grants
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 space-y-4">
            {researchProjects.map(project => (
              <div key={project.id}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-foreground">{project.title}</span>
                  <span className={project.statusClass}>{project.status}</span>
                </div>
                <Progress value={project.progress} className={`h-2 [&>div]:${project.colorClass}`} />
              </div>
            ))}
            <button
              onClick={handleAddProject}
              className="w-full text-xs font-medium text-muted-foreground border border-dashed border-border py-2 rounded-md hover:bg-muted/50 transition-colors"
            >
              + Add New Project Tracker
            </button>
          </CardContent>
        </Card>
      </div>

      {/* Student Table */}
      <Card id="student-management" className="shadow-card border-border/50">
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
                <SelectItem value="Software Engineering">Software Engineering</SelectItem>
                <SelectItem value="Cybersecurity">Cybersecurity</SelectItem>
                <SelectItem value="Artificial Intelligence">Artificial Intelligence</SelectItem>
                <SelectItem value="Information Systems">Information Systems</SelectItem>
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
                <SelectItem value="IT">IT</SelectItem>
                <SelectItem value="Data Science">Data Science</SelectItem>
                <SelectItem value="Mech">Mech</SelectItem>
                <SelectItem value="EEE">EEE</SelectItem>
                <SelectItem value="ECE">ECE</SelectItem>
                <SelectItem value="Aero">Aero</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-wrap gap-3 mb-5">
            {/* Additional Range Filters */}
            <div className="flex items-center gap-3 bg-secondary/30 p-2 px-3 rounded-lg border border-border/50">
              <span className="text-sm font-medium text-muted-foreground">Score Range:</span>
              <Input
                type="number"
                placeholder="Min"
                className="w-[80px] h-8 text-sm"
                value={minScore}
                onChange={(e) => setMinScore(e.target.value)}
                min="0"
                max="100"
              />
              <span className="text-muted-foreground text-sm">-</span>
              <Input
                type="number"
                placeholder="Max"
                className="w-[80px] h-8 text-sm"
                value={maxScore}
                onChange={(e) => setMaxScore(e.target.value)}
                min="0"
                max="100"
              />
            </div>

            <div className="flex items-center gap-3 bg-secondary/30 p-2 px-3 rounded-lg border border-border/50">
              <span className="text-sm font-medium text-muted-foreground">Attendance Range:</span>
              <Input
                type="number"
                placeholder="Min %"
                className="w-[80px] h-8 text-sm"
                value={minAttendance}
                onChange={(e) => setMinAttendance(e.target.value)}
                min="0"
                max="100"
              />
              <span className="text-muted-foreground text-sm">-</span>
              <Input
                type="number"
                placeholder="Max %"
                className="w-[80px] h-8 text-sm"
                value={maxAttendance}
                onChange={(e) => setMaxAttendance(e.target.value)}
                min="0"
                max="100"
              />
            </div>
          </div>

          {/* Results count */}
          <p className="text-xs text-muted-foreground mb-3">Showing {filtered.length} of {students.length} students</p>

          {/* Table */}
          <div className="rounded-lg border border-border overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-secondary/50">
                  <TableHead className="text-xs font-semibold">Name</TableHead>
                  <TableHead className="text-xs font-semibold">Department</TableHead>
                  <TableHead className="text-xs font-semibold">Course</TableHead>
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
                    <TableCell className="text-sm text-foreground">{s.department}</TableCell>
                    <TableCell className="text-sm text-foreground">{s.course}</TableCell>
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
