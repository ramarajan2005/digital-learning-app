import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Download, Calendar, TrendingUp } from "lucide-react";

const reports = [
  {
    id: 1,
    title: "Semester Performance Report",
    description: "Comprehensive overview of academic performance for Fall 2025",
    date: "Jan 15, 2026",
    type: "Academic",
    status: "Ready",
  },
  {
    id: 2,
    title: "Course Completion Certificate - Business Analytics",
    description: "Official completion certificate with final grade",
    date: "Jan 10, 2026",
    type: "Certificate",
    status: "Ready",
  },
  {
    id: 3,
    title: "Learning Activity Summary",
    description: "Monthly breakdown of study hours, quiz attempts, and engagement metrics",
    date: "Feb 1, 2026",
    type: "Activity",
    status: "Ready",
  },
  {
    id: 4,
    title: "Skills Progress Report",
    description: "Detailed assessment of skill development across all enrolled courses",
    date: "Feb 10, 2026",
    type: "Skills",
    status: "Processing",
  },
];

const Reports = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-display font-bold text-foreground">Reports</h2>
        <p className="text-muted-foreground mt-1">Download and view your academic reports</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="shadow-card border-border/50">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-display font-bold text-foreground">{reports.length}</p>
              <p className="text-xs text-muted-foreground">Total Reports</p>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card border-border/50">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-success/10 text-success">
              <Download className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-display font-bold text-foreground">
                {reports.filter((r) => r.status === "Ready").length}
              </p>
              <p className="text-xs text-muted-foreground">Ready to Download</p>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card border-border/50">
          <CardContent className="p-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-display font-bold text-foreground">87%</p>
              <p className="text-xs text-muted-foreground">Overall Score</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-3">
        {reports.map((report) => (
          <Card key={report.id} className="shadow-card border-border/50 hover:shadow-elevated transition-shadow cursor-pointer">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary shrink-0">
                <FileText className="h-6 w-6" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-foreground">{report.title}</h3>
                <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{report.description}</p>
                <div className="flex items-center gap-3 mt-1.5">
                  <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    {report.date}
                  </span>
                  <Badge variant="secondary" className="text-[10px]">{report.type}</Badge>
                </div>
              </div>
              {report.status === "Ready" ? (
                <button className="flex items-center gap-1.5 rounded-lg gradient-primary px-3 py-2 text-xs font-medium text-primary-foreground hover:opacity-90 transition-opacity shrink-0">
                  <Download className="h-3.5 w-3.5" />
                  Download
                </button>
              ) : (
                <Badge variant="secondary" className="text-[10px] shrink-0">Processing...</Badge>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Reports;
