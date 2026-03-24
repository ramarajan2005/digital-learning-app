import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Settings as SettingsIcon, Shield, Bell, User, Save, Lock } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/contexts/AuthContext";

export default function Settings() {
    const { user } = useAuth();

    // Profile State
    const [isEditing, setIsEditing] = useState(false);
    const [name, setName] = useState(user?.name || "ramarajan s");
    const [email, setEmail] = useState(user?.email || "ramarajans979@gmail.com");

    // Password State
    const [isChangingPassword, setIsChangingPassword] = useState(false);
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");

    // Theme State
    const [theme, setTheme] = useState(() => {
        if (typeof window !== "undefined") {
            return localStorage.getItem("theme") || "light";
        }
        return "light";
    });

    // Handle Theme Side Effects
    useEffect(() => {
        const root = window.document.documentElement;
        if (theme === "dark") {
            root.classList.add("dark");
        } else {
            root.classList.remove("dark");
        }
        localStorage.setItem("theme", theme);
    }, [theme]);

    const handleSaveProfile = () => {
        setIsEditing(false);
        toast.success("Profile updated successfully!");
    };

    const handleChangePassword = (e: React.FormEvent) => {
        e.preventDefault();
        if (!currentPassword || !newPassword) {
            toast.error("Please fill in both password fields.");
            return;
        }
        setIsChangingPassword(false);
        setCurrentPassword("");
        setNewPassword("");
        toast.success("Password changed securely!");
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4">
                <h2 className="text-3xl font-display font-bold text-foreground">Settings</h2>
                <p className="text-muted-foreground">Manage your account settings and platform preferences.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {/* Profile Settings */}
                <Card className="shadow-card border-border/50">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <div>
                            <CardTitle className="flex items-center gap-2 text-lg">
                                <User className="h-5 w-5 text-primary" />
                                Profile Settings
                            </CardTitle>
                            <CardDescription className="mt-1">Update your personal information.</CardDescription>
                        </div>
                        <button
                            onClick={() => isEditing ? handleSaveProfile() : setIsEditing(true)}
                            className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${isEditing ? "bg-primary text-primary-foreground hover:bg-primary/90" : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                                }`}
                        >
                            {isEditing ? <><Save className="h-4 w-4" /> Save</> : "Edit"}
                        </button>
                    </CardHeader>
                    <CardContent className="pt-4">
                        <div className="space-y-4">
                            <div className="grid gap-2">
                                <label className="text-sm font-medium">Display Name</label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    disabled={!isEditing}
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-primary/50"
                                />
                            </div>
                            <div className="grid gap-2">
                                <label className="text-sm font-medium">Email Address</label>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    disabled={!isEditing}
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-primary/50"
                                />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Security Settings */}
                <Card className="shadow-card border-border/50">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                            <Shield className="h-5 w-5 text-success" />
                            Security
                        </CardTitle>
                        <CardDescription>Manage your password and authentication.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        {isChangingPassword ? (
                            <form onSubmit={handleChangePassword} className="space-y-3 animate-in fade-in zoom-in-95 duration-200">
                                <div className="grid gap-2">
                                    <input
                                        type="password"
                                        placeholder="Current Password"
                                        value={currentPassword}
                                        onChange={(e) => setCurrentPassword(e.target.value)}
                                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                                    />
                                    <input
                                        type="password"
                                        placeholder="New Password"
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                                    />
                                </div>
                                <div className="flex items-center gap-2">
                                    <button type="submit" className="flex-1 h-9 bg-success text-success-foreground hover:bg-success/90 rounded-md text-sm font-medium transition-colors">
                                        Update Password
                                    </button>
                                    <button type="button" onClick={() => setIsChangingPassword(false)} className="px-3 h-9 bg-secondary text-secondary-foreground hover:bg-secondary/80 rounded-md text-sm font-medium transition-colors">
                                        Cancel
                                    </button>
                                </div>
                            </form>
                        ) : (
                            <div className="space-y-4">
                                <button
                                    onClick={() => setIsChangingPassword(true)}
                                    className="flex items-center gap-2 h-10 px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90 rounded-md text-sm font-medium transition-colors"
                                >
                                    <Lock className="h-4 w-4" /> Change Password
                                </button>
                                <p className="text-sm text-muted-foreground pt-1">Two-factor authentication is currently disabled.</p>
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Notifications */}
                <Card className="shadow-card border-border/50">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                            <Bell className="h-5 w-5 text-accent" />
                            Notifications
                        </CardTitle>
                        <CardDescription>Configure how you receive platform updates.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <label className="flex items-center space-x-3 cursor-pointer group">
                                <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary" defaultChecked />
                                <span className="text-sm group-hover:text-primary transition-colors">Email notifications for new announcements</span>
                            </label>
                            <label className="flex items-center space-x-3 cursor-pointer group">
                                <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary" defaultChecked />
                                <span className="text-sm group-hover:text-primary transition-colors">Weekly digest emails</span>
                            </label>
                        </div>
                    </CardContent>
                </Card>

                {/* Preferences */}
                <Card className="shadow-card border-border/50">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-lg">
                            <SettingsIcon className="h-5 w-5 text-info" />
                            Preferences
                        </CardTitle>
                        <CardDescription>Customize your platform experience.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="grid gap-2">
                                <label className="text-sm font-medium">Theme</label>
                                <select
                                    value={theme}
                                    onChange={(e) => setTheme(e.target.value)}
                                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-primary/50 cursor-pointer"
                                >
                                    <option value="light">Light Mode</option>
                                    <option value="dark">Dark Mode</option>
                                </select>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
