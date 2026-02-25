import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, Download, Calendar, TrendingUp, Presentation, AlertCircle, Plus } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";

const initialReports = [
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
  const [reports, setReports] = useState(initialReports);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Form states for Custom Report Dialog
  const [reportType, setReportType] = useState("Analytics");
  const [reportTitle, setReportTitle] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownload = (title: string) => {
    const waitTime = Math.random() * 1500 + 500; // Between 0.5 and 2 seconds

    toast.promise(
      new Promise((resolve) => setTimeout(resolve, waitTime)),
      {
        loading: `Preparing ${title}...`,
        success: `${title} downloaded securely!`,
        error: `Failed to download ${title}. Please try again later.`,
      }
    );
  };

  const handleCreateCustomReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportTitle.trim()) {
      toast.error("Please provide a title for the custom report.");
      return;
    }

    setIsGenerating(true);

    // Simulate API generation delay
    setTimeout(() => {
      const newReport = {
        id: reports.length + 1,
        title: reportTitle,
        description: `Auto-generated custom ${reportType.toLowerCase()} report based on requested parameters.`,
        date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
        type: reportType,
        status: "Processing", // All new custom reports start as processing
      };

      setReports([newReport, ...reports]);
      setIsGenerating(false);
      setIsDialogOpen(false);
      setReportTitle("");

      toast.success("Custom Report Initiated", {
        description: "Your report is now processing and will be available to download shortly."
      });

      // Bonus: Simulate it finishing processing after 5 seconds
      setTimeout(() => {
        setReports((currentReports) =>
          currentReports.map((r) => r.id === newReport.id ? { ...r, status: "Ready" } : r)
        );
        toast.info(`"${reportTitle}" is now ready for download!`);
      }, 5000);

    }, 1200);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-display font-bold text-foreground">Official Records</h2>
          <p className="text-muted-foreground mt-1">Request, download, and view your academic reports and certificates.</p>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:bg-primary/90 transition-colors shadow-sm w-max">
              <Presentation className="w-4 h-4" /> Request Custom Report
            </button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <form onSubmit={handleCreateCustomReport}>
              <DialogHeader>
                <DialogTitle>Request Custom Report</DialogTitle>
                <DialogDescription>
                  Generate a customized activity or performance document. Processing usually takes a few minutes.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Report Type</label>
                  <select
                    value={reportType}
                    onChange={(e) => setReportType(e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 cursor-pointer"
                  >
                    <option value="Analytics">Full Analytics Export</option>
                    <option value="Academic">Academic Transcript Summary</option>
                    <option value="Activity">Detailed Activity Log</option>
                    <option value="Attendance">Attendance Record</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Report Title / Keyword</label>
                  <input
                    type="text"
                    placeholder="e.g. Midterm Deep Dive"
                    value={reportTitle}
                    onChange={(e) => setReportTitle(e.target.value)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Date Range</label>
                  <select className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 cursor-pointer">
                    <option>Current Semester</option>
                    <option>Last 30 Days</option>
                    <option>All Time</option>
                  </select>
                </div>
              </div>
              <DialogFooter>
                <button
                  type="button"
                  onClick={() => setIsDialogOpen(false)}
                  className="px-4 py-2 rounded-md bg-secondary text-secondary-foreground text-sm font-medium hover:bg-secondary/80"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isGenerating}
                  className="flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 disabled:opacity-50"
                >
                  {isGenerating ? "Generating..." : <><Plus className="w-4 h-4" /> Generate Report</>}
                </button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="shadow-sm border-border/50 hover:shadow-md transition-shadow">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <FileText className="h-7 w-7" />
            </div>
            <div>
              <p className="text-3xl font-display font-bold text-foreground">{reports.length}</p>
              <p className="text-sm font-medium text-muted-foreground">Total Documents</p>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-border/50 hover:shadow-md transition-shadow">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-success/10 text-success">
              <Download className="h-7 w-7" />
            </div>
            <div>
              <p className="text-3xl font-display font-bold text-foreground">
                {reports.filter((r) => r.status === "Ready").length}
              </p>
              <p className="text-sm font-medium text-muted-foreground">Ready to Export</p>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-border/50 hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-accent/20 to-transparent pointer-events-none transition-opacity group-hover:opacity-100 opacity-50"></div>
          <CardContent className="p-5 flex items-center gap-4 z-10 relative">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent">
              <TrendingUp className="h-7 w-7" />
            </div>
            <div>
              <p className="text-3xl font-display font-bold text-foreground">87%</p>
              <p className="text-sm font-medium text-muted-foreground">Term GPA Equivalency</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {reports.map((report) => (
          <Card key={report.id} className="shadow-sm border-border/50 hover:border-primary/50 transition-colors cursor-default overflow-hidden flex flex-col">
            <CardContent className="p-0 flex flex-col h-full">
              <div className="p-5 flex flex-col h-full">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3 w-full">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-secondary-foreground shrink-0 border">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base font-semibold text-foreground line-clamp-1">{report.title}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="secondary" className="text-[10px] uppercase font-bold tracking-wider rounded-sm px-1.5 py-0">
                          {report.type}
                        </Badge>
                        <span className="flex items-center gap-1 text-[11px] text-muted-foreground font-medium">
                          <Calendar className="h-3 w-3" />
                          {report.date}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground mt-4 flex-1 line-clamp-2 leading-relaxed">
                  {report.description}
                </p>

                <div className="pt-4 border-t flex items-center justify-between mt-5">
                  {report.status === "Ready" ? (
                    <span className="text-xs font-semibold text-success flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full bg-success"></div> Available
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-warning flex items-center gap-1 animate-pulse">
                      <AlertCircle className="w-3.5 h-3.5" /> Processing Request
                    </span>
                  )}

                  <button
                    disabled={report.status !== "Ready"}
                    onClick={() => handleDownload(report.title)}
                    className="flex items-center justify-center gap-2 rounded-md bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground px-4 py-2 text-sm font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed group"
                  >
                    {report.status === "Ready" ? (
                      <>
                        <Download className="h-4 w-4 group-hover:-translate-y-0.5 transition-transform" />
                        Download PDF
                      </>
                    ) : (
                      "Unavailable"
                    )}
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Reports;
