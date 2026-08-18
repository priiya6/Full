import { getDb } from "./db";

const COURSES = [
  { name: "Introduction to Algebra", subject: "Mathematics", grade: 6, price: 1200, teacher_name: "Dr. Anil Sharma", teacher_rating: 4.5, description: "Build a strong foundation in algebraic expressions, equations, and problem-solving techniques.", duration: "8 weeks", thumbnail_color: "#6366f1" },
  { name: "Advanced Calculus", subject: "Mathematics", grade: 12, price: 4500, teacher_name: "Prof. Meera Iyer", teacher_rating: 4.9, description: "Master differential and integral calculus with real-world applications and exam preparation.", duration: "12 weeks", thumbnail_color: "#8b5cf6" },
  { name: "Geometry Fundamentals", subject: "Mathematics", grade: 8, price: 1500, teacher_name: "Rajesh Kumar", teacher_rating: 4.2, description: "Explore shapes, theorems, proofs, and spatial reasoning through interactive lessons.", duration: "10 weeks", thumbnail_color: "#6366f1" },
  { name: "Mental Math Mastery", subject: "Mathematics", grade: 4, price: 800, teacher_name: "Sunita Patel", teacher_rating: 4.7, description: "Sharpen arithmetic skills with speed calculation techniques and number tricks.", duration: "6 weeks", thumbnail_color: "#8b5cf6" },
  { name: "Statistics & Probability", subject: "Mathematics", grade: 10, price: 2500, teacher_name: "Dr. Anil Sharma", teacher_rating: 4.5, description: "Learn data analysis, probability theory, and statistical methods for board exams.", duration: "10 weeks", thumbnail_color: "#6366f1" },
  { name: "Physics Mechanics", subject: "Science", grade: 11, price: 3500, teacher_name: "Dr. Vikram Rao", teacher_rating: 4.8, description: "Deep dive into Newton's laws, kinematics, work-energy theorem, and rotational motion.", duration: "14 weeks", thumbnail_color: "#10b981" },
  { name: "Chemistry Basics", subject: "Science", grade: 9, price: 2000, teacher_name: "Priya Menon", teacher_rating: 4.3, description: "Understand atoms, molecules, chemical reactions, and the periodic table with lab demos.", duration: "10 weeks", thumbnail_color: "#14b8a6" },
  { name: "Biology Essentials", subject: "Science", grade: 7, price: 1800, teacher_name: "Dr. Kavita Singh", teacher_rating: 4.6, description: "Explore cells, human anatomy, ecosystems, and genetics with illustrated lessons.", duration: "10 weeks", thumbnail_color: "#10b981" },
  { name: "Environmental Science", subject: "Science", grade: 5, price: 1000, teacher_name: "Amit Joshi", teacher_rating: 4.1, description: "Learn about ecosystems, pollution, conservation, and climate change in an engaging way.", duration: "8 weeks", thumbnail_color: "#14b8a6" },
  { name: "Organic Chemistry", subject: "Science", grade: 12, price: 5000, teacher_name: "Prof. Meera Iyer", teacher_rating: 4.9, description: "Master carbon compounds, reaction mechanisms, and named reactions for competitive exams.", duration: "16 weeks", thumbnail_color: "#10b981" },
  { name: "English Grammar Pro", subject: "English", grade: 6, price: 1100, teacher_name: "Sarah Thomas", teacher_rating: 4.4, description: "Strengthen grammar, sentence construction, and punctuation through practice-based learning.", duration: "8 weeks", thumbnail_color: "#f59e0b" },
  { name: "Creative Writing", subject: "English", grade: 8, price: 1600, teacher_name: "Neha Kapoor", teacher_rating: 4.7, description: "Develop storytelling, essay writing, and poetry skills with guided creative exercises.", duration: "10 weeks", thumbnail_color: "#f97316" },
  { name: "Shakespeare Studies", subject: "English", grade: 10, price: 2200, teacher_name: "Sarah Thomas", teacher_rating: 4.4, description: "Analyze major Shakespearean plays, themes, and their relevance to modern literature.", duration: "8 weeks", thumbnail_color: "#f59e0b" },
  { name: "Public Speaking", subject: "English", grade: 9, price: 1800, teacher_name: "Arjun Nair", teacher_rating: 4.6, description: "Build confidence in speech delivery, debate, and presentation skills.", duration: "6 weeks", thumbnail_color: "#f97316" },
  { name: "Reading Comprehension", subject: "English", grade: 3, price: 700, teacher_name: "Neha Kapoor", teacher_rating: 4.7, description: "Improve reading speed and understanding with age-appropriate stories and exercises.", duration: "8 weeks", thumbnail_color: "#f59e0b" },
  { name: "Indian History", subject: "Social Studies", grade: 7, price: 1300, teacher_name: "Prof. Ramesh Gupta", teacher_rating: 4.3, description: "Journey through ancient, medieval, and modern Indian history with maps and timelines.", duration: "12 weeks", thumbnail_color: "#ef4444" },
  { name: "World Geography", subject: "Social Studies", grade: 8, price: 1500, teacher_name: "Deepa Kulkarni", teacher_rating: 4.5, description: "Explore continents, climates, landforms, and human geography with interactive maps.", duration: "10 weeks", thumbnail_color: "#f43f5e" },
  { name: "Civics & Constitution", subject: "Social Studies", grade: 10, price: 1800, teacher_name: "Prof. Ramesh Gupta", teacher_rating: 4.3, description: "Understand the Indian Constitution, democratic processes, and citizen rights in depth.", duration: "8 weeks", thumbnail_color: "#ef4444" },
  { name: "Economics Fundamentals", subject: "Social Studies", grade: 11, price: 3000, teacher_name: "Dr. Sanjay Verma", teacher_rating: 4.7, description: "Learn micro and macroeconomics concepts, market structures, and Indian economic policy.", duration: "14 weeks", thumbnail_color: "#f43f5e" },
  { name: "Ancient Civilizations", subject: "Social Studies", grade: 5, price: 900, teacher_name: "Deepa Kulkarni", teacher_rating: 4.5, description: "Discover Mesopotamia, Egypt, Indus Valley, and other ancient civilizations through stories.", duration: "8 weeks", thumbnail_color: "#ef4444" },
  { name: "Python for Beginners", subject: "Computer Science", grade: 8, price: 2500, teacher_name: "Karthik Rajan", teacher_rating: 4.8, description: "Start coding with Python — variables, loops, functions, and mini-projects included.", duration: "10 weeks", thumbnail_color: "#3b82f6" },
  { name: "Web Development Basics", subject: "Computer Science", grade: 9, price: 3000, teacher_name: "Sneha Desai", teacher_rating: 4.6, description: "Build websites from scratch using HTML, CSS, and JavaScript with hands-on projects.", duration: "12 weeks", thumbnail_color: "#2563eb" },
  { name: "Data Structures", subject: "Computer Science", grade: 11, price: 4000, teacher_name: "Karthik Rajan", teacher_rating: 4.8, description: "Master arrays, linked lists, trees, graphs, and sorting algorithms with code examples.", duration: "14 weeks", thumbnail_color: "#3b82f6" },
  { name: "Scratch Programming", subject: "Computer Science", grade: 4, price: 600, teacher_name: "Sneha Desai", teacher_rating: 4.6, description: "Introduction to programming logic through visual block-based coding and game creation.", duration: "6 weeks", thumbnail_color: "#2563eb" },
  { name: "AI & Machine Learning Intro", subject: "Computer Science", grade: 12, price: 5500, teacher_name: "Dr. Vikram Rao", teacher_rating: 4.8, description: "Understand AI concepts, neural networks, and build simple ML models with Python.", duration: "16 weeks", thumbnail_color: "#3b82f6" },
  { name: "Trigonometry Deep Dive", subject: "Mathematics", grade: 10, price: 2000, teacher_name: "Rajesh Kumar", teacher_rating: 4.2, description: "Master trigonometric identities, equations, and applications in geometry and physics.", duration: "8 weeks", thumbnail_color: "#8b5cf6" },
  { name: "Lab Science Experiments", subject: "Science", grade: 6, price: 1400, teacher_name: "Amit Joshi", teacher_rating: 4.1, description: "Hands-on science experiments you can do at home with everyday materials.", duration: "8 weeks", thumbnail_color: "#14b8a6" },
  { name: "Essay Writing Masterclass", subject: "English", grade: 11, price: 2800, teacher_name: "Arjun Nair", teacher_rating: 4.6, description: "Learn structured essay writing for board exams and competitive entrance tests.", duration: "8 weeks", thumbnail_color: "#f97316" },
];

export function seedCourses() {
  const db = getDb();
  const count = db.prepare("SELECT COUNT(*) as count FROM courses").get() as { count: number };
  if (count.count > 0) return; // Already seeded

  const insert = db.prepare(`
    INSERT INTO courses (name, subject, grade, price, teacher_name, teacher_rating, description, duration, thumbnail_color)
    VALUES (@name, @subject, @grade, @price, @teacher_name, @teacher_rating, @description, @duration, @thumbnail_color)
  `);

  const insertMany = db.transaction((courses: typeof COURSES) => {
    for (const course of courses) {
      insert.run(course);
    }
  });

  insertMany(COURSES);
}
