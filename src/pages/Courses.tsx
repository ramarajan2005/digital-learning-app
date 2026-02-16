import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { BookOpen, Clock, Users, Star, Search, Filter } from "lucide-react";

const courses = [
  {
    id: 1,
    title: "Machine Learning Fundamentals",
    instructor: "Dr. Sarah Smith",
    category: "AI/ML",
    progress: 72,
    duration: "12 weeks",
    students: 245,
    rating: 4.8,
    image: "🤖",
  },
  {
    id: 2,
    title: "Data Structures & Algorithms",
    instructor: "Prof. Michael Johnson",
    category: "CS Core",
    progress: 45,
    duration: "10 weeks",
    students: 312,
    rating: 4.9,
    image: "🧮",
  },
  {
    id: 3,
    title: "Business Analytics",
    instructor: "Dr. Emily Lee",
    category: "Business",
    progress: 88,
    duration: "8 weeks",
    students: 189,
    rating: 4.7,
    image: "📊",
  },
  {
    id: 4,
    title: "Cloud Computing Essentials",
    instructor: "Prof. James Davis",
    category: "Infrastructure",
    progress: 30,
    duration: "10 weeks",
    students: 167,
    rating: 4.6,
    image: "☁️",
  },
  {
    id: 5,
    title: "Cybersecurity Principles",
    instructor: "Dr. Lisa Wang",
    category: "Security",
    progress: 15,
    duration: "12 weeks",
    students: 198,
    rating: 4.8,
    image: "🔐",
  },
  {
    id: 6,
    title: "Web Development with React",
    instructor: "Prof. Alex Turner",
    category: "Web Dev",
    progress: 60,
    duration: "8 weeks",
    students: 278,
    rating: 4.9,
    image: "⚛️",
  },
];

const categories = ["All", "AI/ML", "CS Core", "Business", "Infrastructure", "Security", "Web Dev"];

const Courses = () => {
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
              className="bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none w-40"
            />
          </div>
          <button className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <Filter className="h-4 w-4" />
            Filter
          </button>
        </div>
      </div>

      {/* Category Chips */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat, i) => (
          <button
            key={cat}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
              i === 0
                ? "gradient-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {courses.map((course) => (
          <Card
            key={course.id}
            className="shadow-card border-border/50 hover:shadow-elevated transition-all duration-300 cursor-pointer group overflow-hidden"
          >
            <div className="h-32 gradient-primary flex items-center justify-center text-4xl group-hover:scale-105 transition-transform duration-300">
              {course.image}
            </div>
            <CardContent className="p-4 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-semibold text-foreground leading-tight group-hover:text-primary transition-colors">
                  {course.title}
                </h3>
                <Badge variant="secondary" className="text-[10px] shrink-0">
                  {course.category}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">{course.instructor}</p>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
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
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-medium text-foreground">{course.progress}%</span>
                </div>
                <Progress value={course.progress} className="h-1.5" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Courses;
