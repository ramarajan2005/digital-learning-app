import { useState } from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { BookOpen, Clock, Users, Star, Search, Filter } from "lucide-react";
import { courses } from "@/data/mockCourses";

const categories = ["All", "AI/ML", "CS Core", "Business", "Infrastructure", "Security", "Web Dev", "Mech", "EEE", "ECE", "Aero"];
const statuses = ["All", "Ongoing", "Pending", "Completed"];

const Courses = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [courseStatus, setCourseStatus] = useState("All");

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || course.category === selectedCategory;
    const matchesStatus =
      courseStatus === "All" ||
      (courseStatus === "Ongoing" && course.progress > 0 && course.progress < 100) ||
      (courseStatus === "Pending" && course.progress === 0) ||
      (courseStatus === "Completed" && course.progress === 100);
    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-foreground">My Courses</h2>
          <p className="text-muted-foreground mt-1">
            {courses.length} courses enrolled
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 rounded-lg bg-card border border-border px-3 py-2">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search courses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none w-40"
            />
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {/* Status Chips */}
        <div className="flex flex-wrap gap-2">
          {statuses.map((status) => {
            const isSelected = courseStatus === status;
            return (
              <button
                key={status}
                onClick={() => setCourseStatus(status)}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${isSelected
                  ? "bg-foreground text-background shadow-sm"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  }`}
              >
                {status}
              </button>
            );
          })}
        </div>

        {/* Category Chips */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${isSelected
                  ? "gradient-primary text-primary-foreground shadow-sm"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                  }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCourses.map((course) => (
            <Link key={course.id} to={`/course/${course.id}`} className="block h-full">
              <Card className="shadow-card border-border/50 hover:shadow-elevated transition-all duration-300 cursor-pointer group overflow-hidden h-full">
                <div className="h-32 gradient-primary flex items-center justify-center text-4xl group-hover:scale-105 transition-transform duration-300">
                  {course.image}
                </div>
                <CardContent className="p-4 space-y-3 flex flex-col justify-between h-[calc(100%-8rem)]">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="text-sm font-semibold text-foreground leading-tight group-hover:text-primary transition-colors">
                        {course.title}
                      </h3>
                      <Badge variant="secondary" className="text-[10px] shrink-0">
                        {course.category}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{course.instructor}</p>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mt-2">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {course.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {course.students}
                      </span>
                      <span className="flex items-center gap-1">
                        <Star className="h-3 w-3 text-accent" />
                        {course.rating}
                      </span>
                    </div>
                  </div>
                  <div className="space-y-1 mt-auto">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Progress</span>
                      <span className="font-medium text-foreground">{course.progress}%</span>
                    </div>
                    <Progress value={course.progress} className="h-1.5" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
          {filteredCourses.length === 0 && (
            <div className="col-span-full py-12 flex flex-col items-center justify-center text-muted-foreground">
              <BookOpen className="h-12 w-12 mb-4 opacity-20" />
              <p className="text-lg font-medium">No courses found</p>
              <p className="text-sm">Try adjusting your search or category filter.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Courses;
