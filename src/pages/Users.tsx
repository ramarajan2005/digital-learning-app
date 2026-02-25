import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users as UsersIcon, Search, Mail } from "lucide-react";
import { students } from "@/data/mockStudents";

export default function Users() {
    const [searchTerm, setSearchTerm] = useState("");

    const filteredUsers = students
        .filter(
            (student) =>
                student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                student.course.toLowerCase().includes(searchTerm.toLowerCase())
        )
        .slice(0, 12); // Grid layout, show a few

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h2 className="text-3xl font-display font-bold text-foreground">User Directory</h2>
                    <p className="text-muted-foreground mt-1">Connect with your peers and classmates.</p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 rounded-lg bg-card border border-border px-3 py-2">
                        <Search className="h-4 w-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search directory..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none w-40 sm:w-60"
                        />
                    </div>
                </div>
            </div>

            <Card className="shadow-card border-border/50">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <UsersIcon className="h-5 w-5 text-primary" />
                        Classmates
                    </CardTitle>
                    <CardDescription>
                        Showing {filteredUsers.length} people based on your search.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                        {filteredUsers.map((user) => (
                            <div key={user.id} className="flex items-center gap-4 p-4 border rounded-lg hover:bg-muted/30 transition-colors">
                                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary text-xl shrink-0">
                                    {user.name.split(" ").map((n) => n[0]).join("")}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <h4 className="font-semibold text-sm truncate">{user.name}</h4>
                                    <p className="text-xs text-muted-foreground truncate">{user.course}</p>
                                    <div className="flex items-center gap-2 mt-2">
                                        <Badge variant="secondary" className="text-[10px]">
                                            {user.year} Year
                                        </Badge>
                                    </div>
                                </div>
                                <button className="p-2 hover:bg-primary/10 hover:text-primary rounded-full transition-colors tooltip" title="Message">
                                    <Mail className="h-4 w-4" />
                                </button>
                            </div>
                        ))}

                        {filteredUsers.length === 0 && (
                            <div className="col-span-full py-12 flex flex-col items-center justify-center text-muted-foreground">
                                <UsersIcon className="h-12 w-12 mb-4 opacity-20" />
                                <p className="text-lg font-medium">No users found</p>
                                <p className="text-sm">Try adjusting your search query.</p>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
