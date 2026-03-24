import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { AppLayout } from "@/components/AppLayout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import FacultyDashboard from "./pages/FacultyDashboard";
import Courses from "./pages/Courses";
import CourseDetail from "./pages/CourseDetail";
import Assessments from "./pages/Assessments";
import Analytics from "./pages/Analytics";
import Reports from "./pages/Reports";
import Notifications from "./pages/Notifications";
import Students from "./pages/Students";
import Settings from "./pages/Settings";
import Fees from "./pages/Fees";
import Users from "./pages/Users";
import Grades from "./pages/Grades";
import NotFound from "./pages/NotFound";
import StudentFees from "./pages/StudentFees";

const queryClient = new QueryClient();

function ProtectedRoute({ children, allowedRole }: { children: React.ReactNode; allowedRole?: "student" | "faculty" }) {
  const { isLoggedIn, role } = useAuth();
  if (!isLoggedIn) return <Navigate to="/login" replace />;
  if (allowedRole && role !== allowedRole) return <Navigate to={role === "faculty" ? "/faculty" : "/"} replace />;
  return <>{children}</>;
}

function AppRoutes() {
  const { isLoggedIn, role } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={isLoggedIn ? <Navigate to={role === "faculty" ? "/faculty" : "/"} replace /> : <Login />} />

      {/* Student routes */}
      <Route path="/" element={<ProtectedRoute allowedRole="student"><AppLayout><Dashboard /></AppLayout></ProtectedRoute>} />
      <Route path="/courses" element={<ProtectedRoute allowedRole="student"><AppLayout><Courses /></AppLayout></ProtectedRoute>} />
      <Route path="/course/:id" element={<ProtectedRoute><AppLayout><CourseDetail /></AppLayout></ProtectedRoute>} />
      <Route path="/assessments" element={<ProtectedRoute allowedRole="student"><AppLayout><Assessments /></AppLayout></ProtectedRoute>} />
      <Route path="/grades" element={<ProtectedRoute allowedRole="student"><AppLayout><Grades /></AppLayout></ProtectedRoute>} />
      <Route path="/analytics" element={<ProtectedRoute allowedRole="student"><AppLayout><Analytics /></AppLayout></ProtectedRoute>} />
      <Route path="/reports" element={<ProtectedRoute allowedRole="student"><AppLayout><Reports /></AppLayout></ProtectedRoute>} />
      <Route path="/notifications" element={<ProtectedRoute allowedRole="student"><AppLayout><Notifications /></AppLayout></ProtectedRoute>} />
      <Route path="/settings" element={<ProtectedRoute><AppLayout><Settings /></AppLayout></ProtectedRoute>} />
      <Route path="/users" element={<ProtectedRoute allowedRole="student"><AppLayout><Users /></AppLayout></ProtectedRoute>} />
      <Route path="/fees" element={<ProtectedRoute allowedRole="student"><AppLayout><StudentFees /></AppLayout></ProtectedRoute>} />

      {/* Faculty routes */}
      <Route path="/faculty" element={<ProtectedRoute allowedRole="faculty"><AppLayout><FacultyDashboard /></AppLayout></ProtectedRoute>} />
      <Route path="/faculty/courses" element={<ProtectedRoute allowedRole="faculty"><AppLayout><Courses /></AppLayout></ProtectedRoute>} />

      <Route path="/faculty/assessments" element={<ProtectedRoute allowedRole="faculty"><AppLayout><Assessments /></AppLayout></ProtectedRoute>} />
      <Route path="/faculty/grades" element={<ProtectedRoute allowedRole="faculty"><AppLayout><Grades /></AppLayout></ProtectedRoute>} />
      <Route path="/faculty/analytics" element={<ProtectedRoute allowedRole="faculty"><AppLayout><Analytics /></AppLayout></ProtectedRoute>} />
      <Route path="/faculty/reports" element={<ProtectedRoute allowedRole="faculty"><AppLayout><Reports /></AppLayout></ProtectedRoute>} />
      <Route path="/faculty/notifications" element={<ProtectedRoute allowedRole="faculty"><AppLayout><Notifications /></AppLayout></ProtectedRoute>} />
      <Route path="/faculty/students" element={<ProtectedRoute allowedRole="faculty"><AppLayout><Students /></AppLayout></ProtectedRoute>} />
      <Route path="/faculty/fees" element={<ProtectedRoute allowedRole="faculty"><AppLayout><Fees /></AppLayout></ProtectedRoute>} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
