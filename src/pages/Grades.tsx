import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Award, FileType2, TrendingUp, Users } from "lucide-react";
import { students } from "@/data/mockStudents";

// Mock data for completed assessments
const completedAssessments = [
    {
        id: 5,
        title: "Sorting Algorithms Quiz",
        course: "Data Structures & Algorithms",
        type: "Quiz",
        date: "Feb 10, 2026",
        score: 45,
        totalPoints: 50,
    },
    {
        id: 6,
        title: "Linear Regression Assignment",
        course: "Machine Learning Fundamentals",
        type: "Assignment",
        date: "Feb 8, 2026",
        score: 92,
        totalPoints: 100,
    },
    {
        id: 7,
        title: "Market Analysis Report",
        course: "Business Analytics",
        type: "Project",
        date: "Feb 5, 2026",
        score: 138,
        totalPoints: 150,
    },
];

const Grades = () => {
    const [grades] = useState(completedAssessments);

    const totalPossible = grades.reduce((sum, a) => sum + (a.totalPoints || 0), 0);
    const totalEarned = grades.reduce((sum, a) => sum + (a.score || 0), 0);
    const avgScore = totalPossible > 0 ? Math.round((totalEarned / totalPossible) * 100) : 0;

    // Sort students from top to bottom based on score
    const rankedStudents = [...students].sort((a, b) => b.score - a.score);

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-display font-bold text-foreground">Grades</h2>
                    <p className="text-muted-foreground mt-1">
                        Review your past grades and academic performance.
                    </p>
                </div>
            </div>

            {/* Overview Card */}
            <Card className="shadow-card border-border/50 bg-gradient-to-br from-background to-primary/5">
                <CardContent className="p-6 flex items-center justify-between">
                    <div className="flex-1 mr-4">
                        <p className="text-sm font-medium text-muted-foreground">Cumulative Average</p>
                        <div className="flex items-end gap-2 mt-1">
                            <p className="text-4xl font-display font-bold text-primary">{avgScore}%</p>
                        </div>
                        <Progress value={avgScore} className="h-2 mt-3 opacity-80 max-w-md" />
                    </div>
                    <div className="h-16 w-16 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                        <TrendingUp className="h-8 w-8" />
                    </div>
                </CardContent>
            </Card>

            {/* Grades List */}
            <Card className="shadow-card border-border/50 overflow-hidden">
                <CardHeader className="bg-muted/30 pb-4 border-b">
                    <CardTitle className="text-lg">Assessment History</CardTitle>
                    <CardDescription>Detailed breakdown of your completed assignments, quizzes, and projects.</CardDescription>
                </CardHeader>
                <CardContent className="p-0 divide-y divide-border">
                    {grades.map((a) => {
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
                                        <p className="text-xs text-muted-foreground mt-1">Graded on: {a.date}</p>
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
                                        <div className="flex items-center justify-end gap-1">
                                            <Award className="h-4 w-4 text-warning mb-1" />
                                            <span className="text-xl font-display font-bold text-foreground">
                                                {a.score}
                                            </span>
                                        </div>
                                        <span className="text-sm text-muted-foreground">
                                            /{a.totalPoints} pts
                                        </span>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                    {grades.length === 0 && (
                        <div className="py-16 text-center text-muted-foreground">
                            <p>No grades available yet.</p>
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Student Leaderboard */}
            <Card className="shadow-card border-border/50 overflow-hidden">
                <CardHeader className="bg-muted/30 pb-4 border-b">
                    <CardTitle className="text-lg flex items-center gap-2">
                        <Users className="h-5 w-5 text-primary" />
                        Student Leaderboard
                    </CardTitle>
                    <CardDescription>Class rankings ordered by overall grade performance.</CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="overflow-x-auto max-h-[500px]">
                        <table className="w-full text-left text-sm whitespace-nowrap">
                            <thead className="bg-muted/50 text-xs uppercase text-muted-foreground sticky top-0 z-10 backdrop-blur-md">
                                <tr>
                                    <th scope="col" className="px-6 py-3 font-medium">Rank</th>
                                    <th scope="col" className="px-6 py-3 font-medium">Student Name</th>
                                    <th scope="col" className="px-6 py-3 font-medium">Course Focus</th>
                                    <th scope="col" className="px-6 py-3 font-medium text-center">Status</th>
                                    <th scope="col" className="px-6 py-3 font-medium text-right">Overall Grade</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {rankedStudents.map((student, idx) => {
                                    let scoreColor = "text-success";
                                    let badgeVariant: "default" | "secondary" | "destructive" = "default";
                                    if (student.score < 60) {
                                        scoreColor = "text-destructive";
                                        badgeVariant = "destructive";
                                    } else if (student.score < 80) {
                                        scoreColor = "text-warning";
                                        badgeVariant = "secondary";
                                    }

                                    return (
                                        <tr key={student.id} className="hover:bg-muted/5 transition-colors">
                                            <td className="px-6 py-4 font-bold text-muted-foreground">#{idx + 1}</td>
                                            <td className="px-6 py-4 font-medium text-foreground">{student.name}</td>
                                            <td className="px-6 py-4 text-muted-foreground">{student.course}</td>
                                            <td className="px-6 py-4 text-center">
                                                <Badge variant={badgeVariant} className="text-[10px] tracking-wider uppercase font-semibold">
                                                    {student.status}
                                                </Badge>
                                            </td>
                                            <td className={`px-6 py-4 text-right font-display font-bold ${scoreColor}`}>
                                                {student.score}%
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default Grades;
