import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { ClipboardCheck, Clock, CheckCircle2, AlertCircle, Timer, UploadCloud, FileType2, Calendar as CalendarIcon } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Calendar } from "@/components/ui/calendar";
import { useAuth } from "@/contexts/AuthContext";

const initialAssessments = [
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
    status: "in_progress",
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
    id: 8,
    title: "Thermodynamics Lab Report",
    course: "Thermodynamics",
    type: "Assignment",
    due: "Feb 22, 2026",
    status: "pending",
    score: null,
    totalPoints: 100,
  },
  {
    id: 9,
    title: "Circuit Theory Problem Set",
    course: "Circuit Theory",
    type: "Assignment",
    due: "Feb 19, 2026",
    status: "in_progress",
    score: null,
    totalPoints: 50,
  },
  {
    id: 10,
    title: "Digital Electronics Final",
    course: "Digital Electronics",
    type: "Exam",
    due: "Mar 05, 2026",
    status: "upcoming",
    score: null,
    totalPoints: 300,
  },
  {
    id: 11,
    title: "Aerodynamics Quiz",
    course: "Aerodynamics",
    type: "Quiz",
    due: "Feb 23, 2026",
    status: "upcoming",
    score: null,
    totalPoints: 20,
  },
  {
    id: 12,
    title: "Cybersecurity Basics Quiz",
    course: "Cybersecurity",
    type: "Quiz",
    due: "Feb 26, 2026",
    status: "pending",
    score: null,
    totalPoints: 30,
  },
  {
    id: 13,
    title: "Software Engineering Group Project",
    course: "Software Engineering",
    type: "Project",
    due: "Mar 10, 2026",
    status: "in_progress",
    score: null,
    totalPoints: 150,
  },
  {
    id: 14,
    title: "Fluid Mechanics Assignment",
    course: "Fluid Mechanics",
    type: "Assignment",
    due: "Feb 28, 2026",
    status: "upcoming",
    score: null,
    totalPoints: 50,
  },
  {
    id: 15,
    title: "Power Systems Analysis",
    course: "Power Systems",
    type: "Assignment",
    due: "Mar 01, 2026",
    status: "pending",
    score: null,
    totalPoints: 100,
  },
  {
    id: 16,
    title: "Flight Dynamics Midterm",
    course: "Flight Dynamics",
    type: "Exam",
    due: "Mar 08, 2026",
    status: "upcoming",
    score: null,
    totalPoints: 250,
  },
  {
    id: 17,
    title: "Information Systems Essay",
    course: "Information Systems",
    type: "Assignment",
    due: "Mar 12, 2026",
    status: "upcoming",
    score: null,
    totalPoints: 80,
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

const generateCourseQuestions = (courseName: string = "this course") => [
  {
    id: 1,
    question: `What is the primary purpose of key concepts in ${courseName}?`,
    options: ["To increase complexity", "To master the fundamentals", "To decrease security", "None of the above"],
    answer: 1
  },
  {
    id: 2,
    question: `Which of the following is considered best practice within ${courseName}?`,
    options: ["Ignoring standard conventions", "Following established guidelines", "Using global variables for everything", "Skipping validations"],
    answer: 1
  },
  {
    id: 3,
    question: `How does a typical application in ${courseName} handle data or state persistence?`,
    options: ["In-memory cache only", "Writing to local text files", "Relational Databases or structured storage", "It doesn't"],
    answer: 2
  },
  {
    id: 4,
    question: `What is a critical metric when analyzing systems in ${courseName}?`,
    options: ["Time / Space complexity", "Lines of code", "Variable naming", "Color scheme"],
    answer: 0
  },
  {
    id: 5,
    question: `In the context of ${courseName}, what defines the blueprint of a core entity?`,
    options: ["Method", "Class / Schema", "Interface", "Function"],
    answer: 1
  },
  {
    id: 6,
    question: `Which design pattern is most frequently discussed in foundational ${courseName} lectures?`,
    options: ["Factory Pattern", "Observer Pattern", "Varied depending on architecture", "Decorator Pattern"],
    answer: 2
  },
  {
    id: 7,
    question: `When tracking changes for projects in ${courseName}, which philosophy is standard?`,
    options: ["Replace old files", "Version Control Systems (like Git)", "Manual backups", "Emailing zips"],
    answer: 1
  },
  {
    id: 8,
    question: `What is a common interfacing module used in ${courseName}?`,
    options: ["API (Application Programming Interface)", "Processor Intermediary", "Automated Integrator", "Advanced Terminal"],
    answer: 0
  },
  {
    id: 9,
    question: `Which data storage paradigm is often favored for unstructured data within ${courseName}?`,
    options: ["PostgreSQL", "MySQL", "NoSQL (like MongoDB)", "Oracle SQL"],
    answer: 2
  },
  {
    id: 10,
    question: `What paradigm provides the fundamental structure for presentation in ${courseName} projects?`,
    options: ["Markup languages (HTML)", "Low-level C", "Assembly", "Machine Code"],
    answer: 0
  },
];

const statusConfig: Record<string, { label: string; variant: "destructive" | "secondary" | "default" | "outline"; icon: typeof Clock }> = {
  pending: { label: "Pending", variant: "destructive", icon: AlertCircle },
  in_progress: { label: "In Progress", variant: "default", icon: Timer },
  upcoming: { label: "Upcoming", variant: "secondary", icon: Clock },
  completed: { label: "Completed", variant: "outline", icon: CheckCircle2 },
};

const Assessments = () => {
  const { role } = useAuth();
  const [assessments, setAssessments] = useState(
    initialAssessments.map(a => ({ ...a, bookedSlot: null as null | { date: string, time: string } }))
  );

  const [bookingAssessment, setBookingAssessment] = useState<{ id: number, title: string } | null>(null);
  const [managingAssessment, setManagingAssessment] = useState<{ id: number, title: string } | null>(null);
  const [attendingAssessment, setAttendingAssessment] = useState<{ id: number, title: string, course: string, totalPoints: number } | null>(null);
  const [mcqAnswers, setMcqAnswers] = useState<Record<number, number>>({});
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string>("10:00 AM");

  const pending = assessments.filter((a) => a.status !== "completed" && !a.bookedSlot);
  const booked = assessments.filter((a) => a.status !== "completed" && a.bookedSlot);
  const completed = assessments.filter((a) => a.status === "completed");

  const totalPossible = completed.reduce((sum, a) => sum + (a.totalPoints || 0), 0);
  const totalEarned = completed.reduce((sum, a) => sum + (a.score || 0), 0);

  const handleSimulateSubmit = (id: number, title: string, totalPts: number, isAttendance: boolean = false) => {
    if (isAttendance) {
      toast.success(`Attending "${title}"...`, {
        description: "Your attendance is being recorded. Please wait.",
        duration: 2000,
      });
    } else {
      toast.success(`Uploading "${title}"...`, {
        description: "Your assignment is being submitted securely. Please wait.",
        duration: 2000,
      });
    }

    setTimeout(() => {
      setAssessments((prev) =>
        prev.map((a) => {
          if (a.id === id) {
            const generatedScore = Math.floor(totalPts * (0.7 + Math.random() * 0.3)); // generates a score between 70-100%
            return { ...a, status: "completed", score: generatedScore };
          }
          return a;
        })
      );
      if (isAttendance) {
        toast.success(`Success! Attendance confirmed.`, {
          description: "Your attendance and participation has been graded.",
        });
      } else {
        toast.success(`Success! Assignment graded.`, {
          description: "Instant rubric analysis completed.",
        });
      }
    }, 2000);
  };

  const handleConfirmBooking = () => {
    if (bookingAssessment && selectedDate) {
      const formattedDate = selectedDate.toLocaleDateString();
      setAssessments(prev => prev.map(a =>
        a.id === bookingAssessment.id
          ? { ...a, bookedSlot: { date: formattedDate, time: selectedTime } }
          : a
      ));
      toast.success(`Slot booked for ${bookingAssessment.title}`, {
        description: `Scheduled for ${formattedDate} at ${selectedTime}.`,
        icon: <CalendarIcon className="h-4 w-4" />
      });
      setBookingAssessment(null);
    }
  };

  const handleSubmitTest = () => {
    if (!attendingAssessment) return;

    const currentQuestions = generateCourseQuestions(attendingAssessment.course);

    if (Object.keys(mcqAnswers).length < currentQuestions.length) {
      toast.error("Incomplete Test", {
        description: "Please answer all questions before submitting."
      });
      return;
    }

    toast.success(`Submitting "${attendingAssessment.title}"...`, {
      description: "Grading your responses...",
      duration: 2000,
    });

    let correctAnswers = 0;
    currentQuestions.forEach(q => {
      if (mcqAnswers[q.id] === q.answer) {
        correctAnswers++;
      }
    });

    const percentage = correctAnswers / currentQuestions.length;

    setTimeout(() => {
      setAssessments((prev) =>
        prev.map((a) => {
          if (a.id === attendingAssessment.id) {
            const generatedScore = Math.round(attendingAssessment.totalPoints * percentage);
            return { ...a, status: "completed", score: generatedScore };
          }
          return a;
        })
      );
      toast.success(`Success! Assessment completed.`, {
        description: `You scored ${correctAnswers} out of ${currentQuestions.length} correct.`,
      });
      setAttendingAssessment(null);
      setMcqAnswers({});
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-display font-bold text-foreground">Assessments</h2>
          <p className="text-muted-foreground mt-1">
            Stay on top of your deadlines and coursework grades.
          </p>
        </div>
      </div>

      {/* Metrics Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card className="shadow-sm border-border/50 bg-gradient-to-br from-background to-destructive/5 hover:shadow-md transition-shadow">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Action Needed</p>
              <p className="text-3xl font-display font-bold text-destructive mt-1">{pending.length}</p>
            </div>
            <div className="h-12 w-12 rounded-full bg-destructive/10 text-destructive flex items-center justify-center shrink-0">
              <AlertCircle className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>

        {role !== "faculty" && (
          <Card className="shadow-sm border-border/50 bg-gradient-to-br from-background to-primary/5 hover:shadow-md transition-shadow">
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Scheduled Slots</p>
                <p className="text-3xl font-display font-bold text-primary mt-1">{booked.length}</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                <CalendarIcon className="h-6 w-6" />
              </div>
            </CardContent>
          </Card>
        )}

        <Card className="shadow-sm border-border/50 bg-gradient-to-br from-background to-success/5 hover:shadow-md transition-shadow">
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Completed Tasks</p>
              <p className="text-3xl font-display font-bold text-success mt-1">{completed.length}</p>
            </div>
            <div className="h-12 w-12 rounded-full bg-success/10 text-success flex items-center justify-center shrink-0">
              <CheckCircle2 className="h-6 w-6" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Interactive Tabs Layout */}
      <Tabs defaultValue="pending" className="w-full">
        <TabsList className={`grid w-full md:w-[600px] mb-4 ${role === 'faculty' ? 'grid-cols-2' : 'grid-cols-3'}`}>
          <TabsTrigger value="pending" className="relative">
            Pending / Upcoming
            {pending.length > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground animate-pulse">
                {pending.length}
              </span>
            )}
          </TabsTrigger>
          {role !== "faculty" && (
            <TabsTrigger value="booked" className="relative">
              Booked Slots
              {booked.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {booked.length}
                </span>
              )}
            </TabsTrigger>
          )}
          <TabsTrigger value="completed">Grades & History</TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="animate-in fade-in slide-in-from-bottom-2 duration-300">
          <Card className="shadow-card border-border/50 overflow-hidden">
            <CardHeader className="bg-muted/30 pb-4 border-b">
              <CardTitle className="text-lg">Upcoming Workload</CardTitle>
              <CardDescription>Stay focused, you have {pending.length} tasks matching this view.</CardDescription>
            </CardHeader>
            <CardContent className="p-0 divide-y divide-border">
              {pending.map((a) => {
                const config = statusConfig[a.status];
                return (
                  <div key={a.id} className="group flex flex-col sm:flex-row sm:items-center gap-4 p-5 hover:bg-primary/5 transition-colors">
                    <div className="flex items-center gap-4 flex-1 min-w-0">
                      <div className={`flex h-12 w-12 items-center justify-center rounded-xl shrink-0 ${a.status === 'pending' ? 'bg-destructive/10 text-destructive' : a.status === 'upcoming' ? 'bg-secondary text-secondary-foreground' : 'bg-primary/10 text-primary'}`}>
                        <config.icon className="h-6 w-6" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-base font-semibold text-foreground truncate group-hover:text-primary transition-colors">{a.title}</p>
                        <p className="text-sm text-muted-foreground mt-0.5">{a.course}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <Badge variant={config.variant} className="text-[10px] px-1.5 py-0 uppercase tracking-widest leading-none h-4">
                            {config.label}
                          </Badge>
                          <Badge variant="outline" className="text-[10px] border-muted-foreground/30 text-muted-foreground px-1.5 py-0 uppercase tracking-widest leading-none h-4">
                            {a.type}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-3 shrink-0 pt-4 sm:pt-0 border-t sm:border-0 border-border/50">
                      <div className="text-left sm:text-right">
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Deadline</p>
                        <p className="text-sm font-medium text-foreground">{a.due}</p>
                      </div>
                      <div className="flex flex-col sm:flex-row items-center gap-2 mt-2 sm:mt-0">
                        {role !== "faculty" && (
                          <button
                            onClick={() => setBookingAssessment({ id: a.id, title: a.title })}
                            className="flex items-center gap-2 px-3 py-1.5 bg-background border border-border rounded-md text-sm font-medium hover:bg-primary/10 hover:text-primary transition-all shadow-sm"
                          >
                            <CalendarIcon className="h-4 w-4" />
                            Book Slot
                          </button>
                        )}
                        {role === "faculty" ? (
                          <button
                            onClick={() => setManagingAssessment({ id: a.id, title: a.title })}
                            className="flex items-center gap-2 px-3 py-1.5 bg-primary border border-primary text-primary-foreground rounded-md text-sm font-medium hover:brightness-110 transition-all shadow-sm"
                          >
                            <ClipboardCheck className="h-4 w-4" />
                            Manage
                          </button>
                        ) : (
                          <button
                            onClick={() => handleSimulateSubmit(a.id, a.title, a.totalPoints)}
                            className="flex items-center gap-2 px-3 py-1.5 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:brightness-110 transition-all shadow-sm"
                          >
                            <UploadCloud className="h-4 w-4" />
                            {a.type === 'Quiz' || a.type === 'Exam' ? 'Start Attempt' : 'Upload'}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
              {pending.length === 0 && (
                <div className="py-16 flex flex-col items-center justify-center text-center">
                  <CheckCircle2 className="h-16 w-16 text-success/20 mb-4" />
                  <h3 className="text-xl font-semibold">You're all caught up!</h3>
                  <p className="text-muted-foreground max-w-sm mt-2">Take a breather, there are no upcoming assignments or exams on your radar.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {role !== "faculty" && (
          <TabsContent value="booked" className="animate-in fade-in slide-in-from-bottom-2 duration-300">
            <Card className="shadow-card border-border/50 overflow-hidden">
              <CardHeader className="bg-muted/30 pb-4 border-b">
                <CardTitle className="text-lg">Your Scheduled Slots</CardTitle>
                <CardDescription>Review and manage your upcoming booked assessment times.</CardDescription>
              </CardHeader>
              <CardContent className="p-0 divide-y divide-border">
                {booked.map((a) => {
                  return (
                    <div key={a.id} className="group flex flex-col sm:flex-row sm:items-center gap-4 p-5 hover:bg-primary/5 transition-colors">
                      <div className="flex items-center gap-4 flex-1 min-w-0">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary shrink-0">
                          <CalendarIcon className="h-6 w-6" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-base font-semibold text-foreground truncate group-hover:text-primary transition-colors">{a.title}</p>
                          <p className="text-sm text-muted-foreground mt-0.5">{a.course}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <Badge variant="default" className="text-[10px] px-1.5 py-0 uppercase tracking-widest leading-none h-4">
                              Scheduled
                            </Badge>
                            <Badge variant="outline" className="text-[10px] border-muted-foreground/30 text-muted-foreground px-1.5 py-0 uppercase tracking-widest leading-none h-4">
                              {a.type}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-3 shrink-0 pt-4 sm:pt-0 border-t sm:border-0 border-border/50">
                        <div className="text-left sm:text-right">
                          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Booked Time</p>
                          <p className="text-sm font-medium text-primary">{a.bookedSlot?.date} at {a.bookedSlot?.time}</p>
                        </div>
                        <div className="flex flex-col sm:flex-row items-center gap-2 mt-2 sm:mt-0">
                          <button
                            onClick={() => setBookingAssessment({ id: a.id, title: a.title })}
                            className="flex items-center gap-2 px-3 py-1.5 bg-background border border-border rounded-md text-sm font-medium hover:bg-primary/10 hover:text-primary transition-all shadow-sm"
                          >
                            Reschedule
                          </button>
                          <button
                            onClick={() => {
                              setAttendingAssessment({ id: a.id, title: a.title, course: a.course, totalPoints: a.totalPoints });
                              setMcqAnswers({});
                            }}
                            className="flex items-center gap-2 px-3 py-1.5 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:brightness-110 transition-all shadow-sm"
                          >
                            <CalendarIcon className="h-4 w-4" />
                            Attend
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
                {booked.length === 0 && (
                  <div className="py-16 flex flex-col items-center justify-center text-center">
                    <CalendarIcon className="h-16 w-16 text-muted-foreground/20 mb-4" />
                    <h3 className="text-xl font-semibold">No slots booked</h3>
                    <p className="text-muted-foreground max-w-sm mt-2">You haven't scheduled any upcoming assessments yet.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        )}

        <TabsContent value="completed" className="animate-in fade-in slide-in-from-bottom-2 duration-300">
          <Card className="shadow-card border-border/50 overflow-hidden">
            <CardHeader className="bg-muted/30 pb-4 border-b">
              <CardTitle className="text-lg">Completed Assessments</CardTitle>
              <CardDescription>Review your past grades and feedback.</CardDescription>
            </CardHeader>
            <CardContent className="p-0 divide-y divide-border">
              {completed.map((a) => {
                const percentage = Math.round((a.score! / a.totalPoints) * 100);
                return (
                  <div key={a.id} className="flex flex-col sm:flex-row sm:items-center gap-4 p-5 hover:bg-muted/20 transition-colors">
                    <div className="flex items-center gap-4 flex-1 min-w-0">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success/10 text-success shrink-0">
                        <FileType2 className="h-6 w-6" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-base font-semibold text-foreground truncate">{a.title}</p>
                        <p className="text-sm text-muted-foreground mt-0.5">{a.course}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between sm:justify-end gap-6 shrink-0 w-full sm:w-auto mt-2 sm:mt-0">
                      <div className="w-32 hidden md:block">
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-muted-foreground">Score</span>
                          <span className="font-medium">{percentage}%</span>
                        </div>
                        <Progress value={percentage} className="h-1.5 [&>div]:bg-success" />
                      </div>
                      <div className="text-right">
                        <span className="text-lg font-display font-bold text-foreground">
                          {a.score}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          /{a.totalPoints} pts
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
              {completed.length === 0 && (
                <div className="py-16 text-center text-muted-foreground">
                  <p>No completed assignments yet.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Managing Dialog Modal */}
      <Dialog open={!!managingAssessment} onOpenChange={(open) => !open && setManagingAssessment(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Manage Assessment</DialogTitle>
            <DialogDescription>
              Manage settings and grading for <strong>{managingAssessment?.title}</strong>.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-3 py-4">
            <button
              onClick={() => {
                toast.success(`Grades published for ${managingAssessment?.title}`);
                setManagingAssessment(null);
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:brightness-110 transition-colors shadow-sm"
            >
              <ClipboardCheck className="h-4 w-4" />
              Publish Grades
            </button>
            <button
              onClick={() => {
                toast.success(`Settings updated for ${managingAssessment?.title}`);
                setManagingAssessment(null);
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-border rounded-md text-foreground text-sm font-medium hover:bg-muted transition-colors shadow-sm"
            >
              Edit Settings
            </button>
            <button
              onClick={() => {
                toast.error(`Assessment ${managingAssessment?.title} deleted`, {
                  description: "The assessment has been successfully removed."
                });
                setAssessments(prev => prev.filter(a => a.id !== managingAssessment?.id));
                setManagingAssessment(null);
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-destructive text-destructive-foreground text-sm font-medium hover:brightness-110 transition-colors shadow-sm"
            >
              Delete Assessment
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Booking Dialog Modal */}
      <Dialog open={!!bookingAssessment} onOpenChange={(open) => !open && setBookingAssessment(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Book Assessment Slot</DialogTitle>
            <DialogDescription>
              Select your preferred date and time for <strong>{bookingAssessment?.title}</strong>.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col md:flex-row gap-4 py-4">
            <div className="flex-1 flex justify-center border border-border/50 rounded-md bg-card shadow-sm">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                className="rounded-md"
              />
            </div>
            <div className="flex flex-col gap-2 w-full md:w-32">
              <p className="text-sm font-medium mb-1">Select Time</p>
              {['09:00 AM', '11:00 AM', '02:00 PM', '04:00 PM'].map((time) => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`px-3 py-2 text-sm rounded-md border transition-colors ${selectedTime === time ? 'bg-primary text-primary-foreground border-primary shadow-sm' : 'bg-background hover:bg-muted'}`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>
          <div className="flex justify-end gap-3 mt-4">
            <button
              onClick={() => setBookingAssessment(null)}
              className="px-4 py-2 rounded-md text-sm font-medium hover:bg-muted transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirmBooking}
              className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:brightness-110 transition-colors shadow-sm"
              disabled={!selectedDate}
            >
              Confirm Booking
            </button>
          </div>
        </DialogContent>
      </Dialog>
      {/* Attending Assessment Dialog Modal */}
      <Dialog open={!!attendingAssessment} onOpenChange={(open) => !open && setAttendingAssessment(null)}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] flex flex-col">
          <DialogHeader>
            <DialogTitle>Assessment Test: {attendingAssessment?.title}</DialogTitle>
            <DialogDescription>
              Please select the correct answer for each multiple-choice question below.
            </DialogDescription>
          </DialogHeader>
          <div className="flex-1 overflow-y-auto pr-2 space-y-6 py-4">
            {attendingAssessment && generateCourseQuestions(attendingAssessment.course).map((q, index) => (
              <div key={q.id} className="space-y-3">
                <p className="font-medium text-foreground">{index + 1}. {q.question}</p>
                <div className="space-y-2">
                  {q.options.map((opt, optIndex) => (
                    <label key={optIndex} className="flex items-center gap-3 p-3 rounded-md border border-border bg-card hover:bg-muted/50 cursor-pointer transition-colors">
                      <input
                        type="radio"
                        name={`question-${q.id}`}
                        value={optIndex}
                        checked={mcqAnswers[q.id] === optIndex}
                        onChange={() => setMcqAnswers(prev => ({ ...prev, [q.id]: optIndex }))}
                        className="w-4 h-4 text-primary focus:ring-primary border-muted-foreground"
                      />
                      <span className="text-sm font-medium">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-between items-center mt-2 pt-4 border-t border-border mt-auto">
            <span className="text-xs text-muted-foreground">
              Answered: {Object.keys(mcqAnswers).length} / {attendingAssessment ? generateCourseQuestions(attendingAssessment.course).length : 10}
            </span>
            <div className="flex gap-3">
              <button
                onClick={() => setAttendingAssessment(null)}
                className="px-4 py-2 rounded-md text-sm font-medium hover:bg-muted transition-colors border border-border"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitTest}
                className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium hover:brightness-110 transition-colors shadow-sm flex items-center gap-2"
              >
                <UploadCloud className="h-4 w-4" />
                Submit Assessment
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Assessments;
