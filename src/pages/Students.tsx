import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Search, Filter, Download, Mail, MoreHorizontal, GraduationCap, AlertTriangle, CheckCircle2 } from "lucide-react";
import { students } from "@/data/mockStudents";
import { toast } from "sonner";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Info } from "lucide-react";

export default function Students() {
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [selectedStudents, setSelectedStudents] = useState<number[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    // Computed Analytics Data
    const metrics = useMemo(() => {
        const total = students.length;
        const avgScore = Math.round(students.reduce((acc, s) => acc + s.score, 0) / total);
        const atRisk = students.filter(s => s.status === "At Risk").length;
        return { total, avgScore, atRisk };
    }, []);

    const filteredStudents = useMemo(() => {
        return students.filter(student => {
            const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                student.course.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesStatus = statusFilter === "All" || student.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [searchTerm, statusFilter]);

    // Pagination
    const totalPages = Math.ceil(filteredStudents.length / itemsPerPage);
    const paginatedStudents = filteredStudents.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const toggleStudentSelection = (id: number) => {
        setSelectedStudents(prev =>
            prev.includes(id) ? prev.filter(sid => sid !== id) : [...prev, id]
        );
    };

    const toggleAllSelection = () => {
        if (selectedStudents.length === paginatedStudents.length) {
            setSelectedStudents([]);
        } else {
            setSelectedStudents(paginatedStudents.map(s => s.id));
        }
    };

    const handleExport = () => {
        if (selectedStudents.length === 0) {
            toast.error("Please select at least one student to export.");
            return;
        }
        toast.success(`Exporting data for ${selectedStudents.length} students to CSV...`);
        setSelectedStudents([]); // Reset selection after action
    };

    const handleMessageBulk = () => {
        if (selectedStudents.length === 0) {
            toast.error("Please select students to message.");
            return;
        }
        toast.success(`Opening composer for ${selectedStudents.length} students...`);
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-display font-bold text-foreground">Students Management</h2>
                    <p className="text-muted-foreground mt-1">Manage enrolled students across all your courses.</p>
                </div>
            </div>

            {/* Quick Metrics Dashboard */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="shadow-sm border-border/50 bg-primary/5">
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="p-4 rounded-full bg-primary/10 text-primary">
                            <Users className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Total Enrolled</p>
                            <h3 className="text-2xl font-bold">{metrics.total}</h3>
                        </div>
                    </CardContent>
                </Card>
                <Card className="shadow-sm border-border/50 bg-info/5">
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="p-4 rounded-full bg-info/10 text-info">
                            <GraduationCap className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Average Score</p>
                            <h3 className="text-2xl font-bold">{metrics.avgScore}%</h3>
                        </div>
                    </CardContent>
                </Card>
                <Card className="shadow-sm border-border/50 bg-destructive/5 cursor-pointer hover:bg-destructive/10 transition-colors" onClick={() => setStatusFilter("At Risk")}>
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="p-4 rounded-full bg-destructive/10 text-destructive">
                            <AlertTriangle className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Students At Risk</p>
                            <h3 className="text-2xl font-bold">{metrics.atRisk}</h3>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Table Area */}
            <Card className="shadow-card border-border/50">
                <CardHeader className="pb-4 border-b">
                    <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4">
                        <div>
                            <CardTitle className="text-lg">Student Roster</CardTitle>
                            <CardDescription>
                                Showing {((currentPage - 1) * itemsPerPage) + 1}-{Math.min(currentPage * itemsPerPage, filteredStudents.length)} of {filteredStudents.length} students.
                            </CardDescription>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                            {/* Actions Group */}
                            {selectedStudents.length > 0 && (
                                <div className="flex items-center gap-2 mr-4 bg-muted/50 p-1 rounded-md animate-in fade-in zoom-in-95 duration-200">
                                    <span className="text-xs font-medium px-2 text-muted-foreground">{selectedStudents.length} selected</span>
                                    <button onClick={handleMessageBulk} className="p-2 bg-background border rounded hover:text-primary transition-colors tooltip" title="Message Students">
                                        <Mail className="h-4 w-4" />
                                    </button>
                                    <button onClick={handleExport} className="p-2 bg-background border rounded hover:text-primary transition-colors tooltip" title="Export CSV">
                                        <Download className="h-4 w-4" />
                                    </button>
                                </div>
                            )}

                            {/* Filters Group */}
                            <div className="flex items-center gap-2 rounded-lg bg-card border border-border px-3 py-2">
                                <Search className="h-4 w-4 text-muted-foreground" />
                                <input
                                    type="text"
                                    placeholder="Search details..."
                                    value={searchTerm}
                                    onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                                    className="bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none w-32 sm:w-48"
                                />
                            </div>

                            <select
                                className="h-10 rounded-lg bg-card border border-border px-3 py-2 text-sm text-foreground outline-none focus:ring-1 focus:ring-primary"
                                value={statusFilter}
                                onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
                            >
                                <option value="All">All Statuses</option>
                                <option value="Excellent">Excellent</option>
                                <option value="Good">Good</option>
                                <option value="Average">Average</option>
                                <option value="At Risk">At Risk</option>
                            </select>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-muted/30 text-muted-foreground text-xs uppercase font-medium border-b">
                                <tr>
                                    <th className="px-4 py-4 w-12 text-center">
                                        <input
                                            type="checkbox"
                                            className="rounded border-gray-300 text-primary focus:ring-primary w-4 h-4 cursor-pointer"
                                            checked={selectedStudents.length === paginatedStudents.length && paginatedStudents.length > 0}
                                            onChange={toggleAllSelection}
                                        />
                                    </th>
                                    <th className="px-4 py-4">Student</th>
                                    <th className="px-4 py-4">Course Enrollment</th>
                                    <th className="px-4 py-4 text-center">Score</th>
                                    <th className="px-4 py-4 text-center">Attendance</th>
                                    <th className="px-4 py-4">Status</th>
                                    <th className="px-4 py-4 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {paginatedStudents.length > 0 ? paginatedStudents.map((student) => {
                                    const isSelected = selectedStudents.includes(student.id);
                                    return (
                                        <tr key={student.id} className={`hover:bg-muted/30 transition-colors ${isSelected ? 'bg-primary/5' : ''}`}>
                                            <td className="px-4 py-3 text-center">
                                                <input
                                                    type="checkbox"
                                                    className="rounded border-gray-300 text-primary focus:ring-primary w-4 h-4 cursor-pointer"
                                                    checked={isSelected}
                                                    onChange={() => toggleStudentSelection(student.id)}
                                                />
                                            </td>
                                            <td className="px-4 py-3">
                                                <div className="flex items-center gap-3">
                                                    <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary text-xs shrink-0">
                                                        {student.name.split(' ').map(n => n[0]).join('')}
                                                    </div>
                                                    <div>
                                                        <div className="font-semibold text-foreground">{student.name}</div>
                                                        <div className="text-xs text-muted-foreground">{student.email}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3">
                                                <div className="font-medium text-foreground">{student.course}</div>
                                                <div className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                                                    Year: <span className="font-medium">{student.year}</span> • Dept: <span className="font-medium">{student.department}</span>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 text-center">
                                                <div className="font-semibold">{student.score}%</div>
                                                <div className="w-full bg-muted rounded-full h-1.5 mt-1 overflow-hidden flex">
                                                    <div className={`h-1.5 rounded-full ${student.score >= 80 ? 'bg-success' : student.score > 60 ? 'bg-info' : 'bg-destructive'}`} style={{ width: `${student.score}%` }}></div>
                                                </div>
                                            </td>
                                            <td className="px-4 py-3 text-center">
                                                <span className={`font-medium ${student.attendance < 75 ? 'text-destructive' : 'text-foreground'}`}>
                                                    {student.attendance}%
                                                </span>
                                            </td>
                                            <td className="px-4 py-3">
                                                <Popover>
                                                    <PopoverTrigger asChild>
                                                        <div className="cursor-pointer inline-flex title='Click to view details'">
                                                            <Badge
                                                                variant="outline"
                                                                className={
                                                                    student.status === "Excellent" ? "border-success/50 text-success bg-success/10 hover:bg-success/20" :
                                                                        student.status === "At Risk" ? "border-destructive/50 text-destructive bg-destructive/10 hover:bg-destructive/20" :
                                                                            student.status === "Good" ? "border-info/50 text-info bg-info/10 hover:bg-info/20" :
                                                                                "border-muted-foreground/50 text-muted-foreground bg-muted/50 hover:bg-muted"
                                                                }
                                                            >
                                                                {student.status === "Excellent" && <CheckCircle2 className="w-3 h-3 mr-1" />}
                                                                {student.status === "At Risk" && <AlertTriangle className="w-3 h-3 mr-1" />}
                                                                {student.status}
                                                            </Badge>
                                                        </div>
                                                    </PopoverTrigger>
                                                    <PopoverContent className="w-64 p-3 text-sm rounded-md shadow-md border bg-popover" align="start" sideOffset={5}>
                                                        <div className="flex items-start gap-2 font-semibold mb-1.5 border-b pb-2 border-border/50">
                                                            <Info className="h-4 w-4 mt-0.5 text-muted-foreground" />
                                                            <div>Status Explanation</div>
                                                        </div>
                                                        <p className="text-muted-foreground pt-1">{student.statusReason}</p>
                                                    </PopoverContent>
                                                </Popover>
                                            </td>
                                            <td className="px-4 py-3 text-center">
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <button className="p-2 hover:bg-muted rounded-md transition-colors text-muted-foreground hover:text-foreground">
                                                            <MoreHorizontal className="h-4 w-4" />
                                                        </button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end" className="w-48">
                                                        <DropdownMenuLabel>Student Actions</DropdownMenuLabel>
                                                        <DropdownMenuSeparator />
                                                        <DropdownMenuItem onClick={() => toast.success(`Viewing profile: ${student.name}`)}>View Full Profile</DropdownMenuItem>
                                                        <DropdownMenuItem onClick={() => toast.success(`Messaging: ${student.email}`)}>Send Direct Message</DropdownMenuItem>
                                                        <DropdownMenuItem onClick={() => toast.success(`Opening transcript for ${student.name}`)}>View Transcript</DropdownMenuItem>
                                                        <DropdownMenuSeparator />
                                                        <DropdownMenuItem className="text-destructive focus:bg-destructive focus:text-destructive-foreground">Flag for Intervention</DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </td>
                                        </tr>
                                    );
                                }) : (
                                    <tr>
                                        <td colSpan={7} className="px-4 py-12 text-center">
                                            <div className="flex flex-col items-center justify-center text-muted-foreground">
                                                <Users className="h-10 w-10 mb-3 opacity-20" />
                                                <p className="text-lg font-medium">No students found</p>
                                                <p className="text-sm">Try adjusting your search or status filters.</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
                {/* Pagination Controls */}
                {totalPages > 1 && (
                    <div className="flex items-center justify-between p-4 border-t">
                        <div className="text-sm text-muted-foreground">
                            Page <span className="font-medium text-foreground">{currentPage}</span> of <span className="font-medium text-foreground">{totalPages}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                disabled={currentPage === 1}
                                className="px-3 py-1.5 border rounded-md text-sm font-medium hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                Previous
                            </button>
                            <button
                                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                                disabled={currentPage === totalPages}
                                className="px-3 py-1.5 border rounded-md text-sm font-medium hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                            >
                                Next
                            </button>
                        </div>
                    </div>
                )}
            </Card>
        </div>
    );
}
