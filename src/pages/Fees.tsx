import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Receipt, Download, TrendingUp, AlertTriangle, Search, Filter } from "lucide-react";
import { useState } from "react";

import { students } from "@/data/mockStudents";
import { useMemo } from "react";

const allStudentFees = students.map((s) => {
    const amount = "₹" + (800 + (s.id * 13) % 400).toString();
    const date = `Oct ${10 + (s.id % 20)}, 2025`;
    let status = "Paid";
    if (s.id % 7 === 0) status = "Overdue";
    else if (s.id % 5 === 0) status = "Pending";

    return {
        id: `TRX-${s.id.toString().padStart(3, '0')}`,
        student: s.name,
        course: s.course,
        amount,
        date,
        status,
    };
});

export default function Fees() {
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");

    const filteredTransactions = useMemo(() => {
        return allStudentFees.filter(trx => {
            const matchesSearch = trx.student.toLowerCase().includes(searchTerm.toLowerCase()) || trx.course.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesStatus = statusFilter === "All" || trx.status === statusFilter;
            return matchesSearch && matchesStatus;
        });
    }, [searchTerm, statusFilter]);

    const totalRevenue = useMemo(() => {
        return allStudentFees
            .filter(t => t.status === "Paid")
            .reduce((sum, t) => sum + parseInt(t.amount.replace('₹', '').replace(/,/g, '')), 0);
    }, []);

    const pendingCount = useMemo(() => allStudentFees.filter(t => t.status === "Pending").length, []);
    const overdueCount = useMemo(() => allStudentFees.filter(t => t.status === "Overdue").length, []);

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-display font-bold text-foreground">Fees Management</h2>
                    <p className="text-muted-foreground mt-1">Overview of student payments and pending fees.</p>
                </div>
                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors">
                        <Download className="w-4 h-4" />
                        Export Report
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="shadow-sm border-border/50 bg-primary/5">
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="p-4 rounded-full bg-primary/10 text-primary">
                            <TrendingUp className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Total Revenue</p>
                            <h3 className="text-2xl font-bold">₹{totalRevenue.toLocaleString()}</h3>
                        </div>
                    </CardContent>
                </Card>
                <Card className="shadow-sm border-border/50 bg-info/5">
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="p-4 rounded-full bg-info/10 text-info">
                            <Receipt className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Pending Payments</p>
                            <h3 className="text-2xl font-bold">{pendingCount}</h3>
                        </div>
                    </CardContent>
                </Card>
                <Card className="shadow-sm border-border/50 bg-destructive/5">
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="p-4 rounded-full bg-destructive/10 text-destructive">
                            <AlertTriangle className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Overdue</p>
                            <h3 className="text-2xl font-bold">{overdueCount}</h3>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Card className="shadow-sm border-border/50">
                <CardHeader className="pb-4 border-b">
                    <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                        <div>
                            <CardTitle className="text-lg">All Students Fees Status</CardTitle>
                            <CardDescription>A list of all students and their fee payment status.</CardDescription>
                        </div>
                        <div className="flex flex-wrap items-center gap-3">
                            <div className="flex items-center gap-2 rounded-lg bg-card border border-border px-3 py-2">
                                <Search className="h-4 w-4 text-muted-foreground" />
                                <input
                                    type="text"
                                    placeholder="Search student or course..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none w-48 sm:w-64"
                                />
                            </div>
                            <div className="flex items-center gap-2 rounded-lg bg-card border border-border px-3 py-2">
                                <Filter className="h-4 w-4 text-muted-foreground" />
                                <select
                                    className="bg-transparent text-sm text-foreground outline-none"
                                    value={statusFilter}
                                    onChange={(e) => setStatusFilter(e.target.value)}
                                >
                                    <option value="All">All Status</option>
                                    <option value="Paid">Paid</option>
                                    <option value="Pending">Pending</option>
                                    <option value="Overdue">Overdue</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-muted/30 text-muted-foreground text-xs uppercase font-medium border-b">
                                <tr>
                                    <th className="px-6 py-4">Transaction ID</th>
                                    <th className="px-6 py-4">Student</th>
                                    <th className="px-6 py-4">Course</th>
                                    <th className="px-6 py-4 text-right">Amount</th>
                                    <th className="px-6 py-4 text-center">Date</th>
                                    <th className="px-6 py-4">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border">
                                {filteredTransactions.map((trx) => (
                                    <tr key={trx.id} className="hover:bg-muted/30 transition-colors">
                                        <td className="px-6 py-4 font-medium text-foreground">{trx.id}</td>
                                        <td className="px-6 py-4">{trx.student}</td>
                                        <td className="px-6 py-4 text-muted-foreground">{trx.course}</td>
                                        <td className="px-6 py-4 text-right font-semibold">{trx.amount}</td>
                                        <td className="px-6 py-4 text-center text-muted-foreground">{trx.date}</td>
                                        <td className="px-6 py-4">
                                            <Badge
                                                variant="outline"
                                                className={
                                                    trx.status === "Paid" ? "border-success/50 text-success bg-success/10" :
                                                        trx.status === "Pending" ? "border-info/50 text-info bg-info/10" :
                                                            "border-destructive/50 text-destructive bg-destructive/10"
                                                }
                                            >
                                                {trx.status}
                                            </Badge>
                                        </td>
                                    </tr>
                                ))}
                                {filteredTransactions.length === 0 && (
                                    <tr>
                                        <td colSpan={6} className="px-6 py-12 text-center text-muted-foreground">
                                            No transactions found.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
