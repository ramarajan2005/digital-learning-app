import { useParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { PlayCircle, FileText, CheckCircle, Clock, Link as LinkIcon, Download, BookOpen, FileDigit } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import { courses } from "@/data/mockCourses";


// Set up PDF worker
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url,
).toString();

const CourseDetail = () => {
    const { id } = useParams();
    const course = courses.find((c) => c.id === Number(id));
    const courseTitle = course ? course.title : "Course Details";

    // In a real app, you would fetch the course details from an API using the ID
    // For now, we'll use a placeholder detail view
    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4">
                <h2 className="text-3xl font-display font-bold text-foreground">{courseTitle}</h2>
                <div className="flex gap-2">
                    <Badge variant="secondary">In Progress</Badge>
                    <Badge variant="outline">Course ID: {id}</Badge>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <Card className="shadow-card border-border/50">
                        <CardHeader>
                            <CardTitle>Course Overview</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground mb-4">
                                This is a detailed view of the course. Here you would find the syllabus, learning objectives, and other important information about the course content.
                            </p>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4 p-3 rounded-lg border bg-card hover:bg-muted/50 transition-colors">
                                    <PlayCircle className="text-primary h-8 w-8" />
                                    <div className="flex-1">
                                        <h4 className="font-semibold text-sm">Module 1: Introduction</h4>
                                        <p className="text-xs text-muted-foreground mt-1">1h 15m • Video Lecture</p>
                                    </div>
                                    <Badge className="bg-success text-success-foreground hover:bg-success/90">Completed</Badge>
                                </div>
                                <div className="flex items-center gap-4 p-3 rounded-lg border bg-card hover:bg-muted/50 transition-colors">
                                    <FileText className="text-info h-8 w-8" />
                                    <div className="flex-1">
                                        <h4 className="font-semibold text-sm">Module 1: Reading Materials</h4>
                                        <p className="text-xs text-muted-foreground mt-1">45m • Reading</p>
                                    </div>
                                    <Badge className="bg-success text-success-foreground hover:bg-success/90">Completed</Badge>
                                </div>
                                <div className="flex items-center gap-4 p-3 rounded-lg border bg-card hover:bg-muted/50 transition-colors border-primary/20">
                                    <PlayCircle className="text-primary h-8 w-8" />
                                    <div className="flex-1">
                                        <h4 className="font-semibold text-sm">Module 2: Core Concepts</h4>
                                        <p className="text-xs text-muted-foreground mt-1">2h 30m • Video Lecture</p>
                                    </div>
                                    <Badge variant="outline" className="border-primary text-primary">Resume</Badge>
                                </div>
                                <div className="flex items-center gap-4 p-3 rounded-lg border bg-card opacity-60">
                                    <CheckCircle className="text-muted-foreground h-8 w-8" />
                                    <div className="flex-1">
                                        <h4 className="font-semibold text-sm">Module 2: Assessment</h4>
                                        <p className="text-xs text-muted-foreground mt-1">1h 00m • Quiz</p>
                                    </div>
                                    <span className="text-xs text-muted-foreground">Locked</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="shadow-card border-border/50">
                        <CardHeader>
                            <CardTitle>Study Resources</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <Dialog>
                                    <DialogTrigger asChild>
                                        <button className="w-full text-left flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors group border border-border bg-card">
                                            <div className="bg-primary/10 text-primary p-2 rounded-md group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                                                <FileText className="h-5 w-5" />
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-sm group-hover:text-primary transition-colors">{courseTitle} Syllabus (PDF)</h4>
                                                <p className="text-xs text-muted-foreground mt-0.5">Comprehensive overview of all topics covered.</p>
                                            </div>
                                            <Download className="h-4 w-4 ml-auto text-muted-foreground group-hover:text-primary mt-1" />
                                        </button>
                                    </DialogTrigger>
                                    <DialogContent className="max-w-4xl w-full h-[80vh] flex flex-col">
                                        <DialogHeader>
                                            <DialogTitle>{courseTitle} - Syllabus</DialogTitle>
                                        </DialogHeader>
                                        <div className="flex-1 bg-muted rounded-md border mt-4 overflow-y-auto flex justify-center items-start">
                                            <Document
                                                file="https://raw.githubusercontent.com/mozilla/pdf.js/ba2edeae/web/compressed.tracemonkey-pldi-09.pdf"
                                                className="border shadow-sm my-4"
                                                loading={<div className="flex items-center justify-center h-48 w-full">Loading PDF Document...</div>}
                                            >
                                                <Page pageNumber={1} width={800} />
                                            </Document>
                                        </div>
                                    </DialogContent>
                                </Dialog>

                                <Dialog>
                                    <DialogTrigger asChild>
                                        <button className="w-full text-left flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors group border border-border bg-card">
                                            <div className="bg-info/10 text-info p-2 rounded-md group-hover:bg-info group-hover:text-info-foreground transition-colors">
                                                <BookOpen className="h-5 w-5" />
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-sm group-hover:text-info transition-colors">Recommended Reading</h4>
                                                <p className="text-xs text-muted-foreground mt-0.5">Read about React fundamentals.</p>
                                            </div>
                                            <LinkIcon className="h-4 w-4 ml-auto text-muted-foreground group-hover:text-info mt-1" />
                                        </button>
                                    </DialogTrigger>
                                    <DialogContent className="max-w-4xl w-full h-[80vh] flex flex-col">
                                        <DialogHeader>
                                            <DialogTitle>React Documentation</DialogTitle>
                                        </DialogHeader>
                                        <div className="flex-1 bg-background rounded-md border mt-4 overflow-hidden">
                                            <iframe src="https://react.dev/learn" className="w-full h-full border-0" title="React Documentation" />
                                        </div>
                                    </DialogContent>
                                </Dialog>

                                <Dialog>
                                    <DialogTrigger asChild>
                                        <button className="w-full text-left flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors group border border-border bg-card">
                                            <div className="bg-accent/10 text-accent p-2 rounded-md group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                                                <FileText className="h-5 w-5" />
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-sm group-hover:text-accent transition-colors">Practice Exercises</h4>
                                                <p className="text-xs text-muted-foreground mt-0.5">Zip file containing weekly practice problems.</p>
                                            </div>
                                            <Download className="h-4 w-4 ml-auto text-muted-foreground group-hover:text-accent mt-1" />
                                        </button>
                                    </DialogTrigger>
                                    <DialogContent className="max-w-3xl">
                                        <DialogHeader>
                                            <DialogTitle>Download Practice Exercises</DialogTitle>
                                        </DialogHeader>
                                        <div className="py-6 flex flex-col items-center justify-center text-center space-y-4">
                                            <div className="h-16 w-16 bg-accent/10 text-accent flex items-center justify-center rounded-full">
                                                <FileText className="h-8 w-8" />
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-lg">week_1_4_exercises.zip</h3>
                                                <p className="text-muted-foreground text-sm">4.2 MB • Contains 12 practice problem sets</p>
                                            </div>
                                            <button className="gradient-primary text-primary-foreground px-4 py-2 rounded-md font-medium text-sm shadow-md mt-4 hover:opacity-90 flex items-center gap-2">
                                                <Download className="h-4 w-4" /> Wait... Generating Download Link
                                            </button>
                                        </div>
                                    </DialogContent>
                                </Dialog>

                                <Dialog>
                                    <DialogTrigger asChild>
                                        <button className="w-full text-left flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors group border border-border bg-card">
                                            <div className="bg-destructive/10 text-destructive p-2 rounded-md group-hover:bg-destructive group-hover:text-destructive-foreground transition-colors">
                                                <PlayCircle className="h-5 w-5" />
                                            </div>
                                            <div>
                                                <h4 className="font-semibold text-sm group-hover:text-destructive transition-colors">Video Lecture: {courseTitle} Intro</h4>
                                                <p className="text-xs text-muted-foreground mt-0.5">Watch the introductory YouTube lecture on this topic.</p>
                                            </div>
                                            <PlayCircle className="h-4 w-4 ml-auto text-muted-foreground group-hover:text-destructive mt-1" />
                                        </button>
                                    </DialogTrigger>
                                    <DialogContent className="max-w-4xl w-full h-[80vh] flex flex-col p-6">
                                        <DialogHeader>
                                            <DialogTitle>{courseTitle} - Video Lecture</DialogTitle>
                                        </DialogHeader>
                                        <div className="flex-1 rounded-lg border mt-4 overflow-hidden shadow-card bg-black flex items-center justify-center">
                                            <iframe
                                                src={course?.ytVideo || "https://www.youtube.com/embed/M7lc1UVf-VE"}
                                                className="w-full h-full border-0"
                                                title="Course Video Lecture"
                                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                allowFullScreen
                                            />
                                        </div>
                                    </DialogContent>
                                </Dialog>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card className="shadow-card border-border/50">
                        <CardContent className="p-6">
                            <div className="space-y-4">
                                <div className="h-40 rounded-xl gradient-primary flex items-center justify-center text-5xl">
                                    📚
                                </div>
                                <h3 className="text-xl font-bold">Your Progress</h3>
                                <div className="space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Course Completion</span>
                                        <span className="font-medium">45%</span>
                                    </div>
                                    <Progress value={45} className="h-2" />
                                </div>
                                <div className="pt-4 space-y-3">
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <Clock className="h-4 w-4" />
                                        <span>Estimated time remaining: <strong className="text-foreground">4h 30m</strong></span>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default CourseDetail;
