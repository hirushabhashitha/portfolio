// EDIT EVERYTHING HERE. All personal content lives in this file.
export const site = {
  name: "Hirusha Bhashitha",
  initials: "HB",
  role: "Software Engineering Undergraduate",
  tagline: "I build full-stack web and mobile apps, from clean React interfaces to solid backend APIs.",
  roles: ["Software Engineering Undergraduate", "Full-Stack Developer", "Problem Solver"],
  github: "hirushabhashitha",
  email: "2003hirusha@gmail.com",
  linkedin: "https://www.linkedin.com/in/hirusha-bhashitha/",
  location: "Sri Lanka",
  cv: "/cv.pdf",
  story: [
    "I’m a Software Engineering student at NIBM, currently following the BSc (Hons) Computing pathway. I work across the full stack with React.js, Next.js, ASP.NET Core, Spring Boot and Node.js, and I’m comfortable with MySQL, PostgreSQL, MongoDB and Firebase.",
    "I enjoy writing clean, maintainable code in Agile teams and turning real-world problems into working software. I’m currently looking for an Intern Software Engineer role.",
  ],
};

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export const education = [
  {
    school: "National Institute of Business Management (NIBM)",
    degree: "BSc (Hons) Computing – Software Engineering Pathway",
    period: "2025 Nov – Present",
    gpa: "",
    modules: [] as string[],
    achievements: [] as string[],
  },
  {
    school: "National Institute of Business Management (NIBM)",
    degree: "Higher National Diploma in Software Engineering",
    period: "2024 Dec – 2025 Dec",
    gpa: "Current GPA 3.15",
    modules: [] as string[],
    achievements: [] as string[],
  },
  {
    school: "National Institute of Business Management (NIBM)",
    degree: "Diploma in Software Engineering",
    period: "2023 Dec – 2024 Dec",
    gpa: "GPA 3.25",
    modules: [] as string[],
    achievements: [] as string[],
  },
  {
    school: "Mahinda Rajapaksha College, Matara",
    degree: "G.C.E. Advanced Level",
    period: "2021",
    gpa: "",
    modules: [] as string[],
    achievements: [] as string[],
  },
];

export const stats = [
  { label: "Projects built", value: 6 },
  { label: "Technologies", value: 25 },
  { label: "Years coding", value: 3 },
];

// Levels (0-100) are estimates. Adjust them to match how you honestly rate yourself.
export const skillGroups: { title: string; items: [string, number][] }[] = [
  { title: "Frontend", items: [["React.js", 85], ["Next.js", 80], ["JavaScript", 85], ["HTML & CSS", 90]] },
  { title: "Backend", items: [["ASP.NET / C#", 80], ["Spring Boot / Java", 75], ["Node.js / Express", 75], ["PHP", 65]] },
  { title: "Databases", items: [["MySQL", 85], ["MongoDB", 75], ["PostgreSQL", 70], ["Firebase", 70]] },
  { title: "Mobile & Tools", items: [["Flutter / Dart", 65], ["Kotlin", 65], ["Git & GitHub", 85], ["VS Code / Visual Studio", 90]] },
];

export const learning = ["Cloud services", "System Design", "Testing", "Docker"];

// Repo names shown first (must match your GitHub repo names exactly)
export const featured: string[] = [];

// Used when the GitHub API fails or you have no public repos yet
export const fallbackProjects = [
  { name: "SmartLicense", description: "Online driving licence application and management system: applicant onboarding, driving school enrolment, online payments and a 40-question MCQ exam, plus a C# WinForms admin panel.", language: "C#" as string | null, stars: 0, topics: ["react", "aspnet-web-api", "mysql"], url: "https://github.com/hirushabhashitha", demo: "" },
  { name: "Common-Table", description: "Recipe sharing and cooking platform with multi-field search, serving calculator, guided cook mode with timers, ratings, comments and JWT authentication.", language: "JavaScript" as string | null, stars: 0, topics: ["react", "express", "mongodb"], url: "https://github.com/hirushabhashitha", demo: "" },
  { name: "Driftway", description: "Full-stack vehicle rental platform for cars, scooters and vans with filtering, bookings, fleet admin, role-based access and printable invoices.", language: "TypeScript" as string | null, stars: 0, topics: ["nextjs", "spring-boot", "postgresql"], url: "https://github.com/hirushabhashitha", demo: "" },
  { name: "Medi-Care", description: "Hospital management system covering patients, appointments, medical records, pharmacy, lab, billing and audit trails with role-based dashboards.", language: "TypeScript" as string | null, stars: 0, topics: ["nextjs", "tailwind", "sqlite"], url: "https://github.com/hirushabhashitha", demo: "" },
  { name: "JobSpot", description: "Mobile job search and recruitment app with OTP authentication, saved jobs, application tracking and push notifications using Firebase.", language: "Kotlin" as string | null, stars: 0, topics: ["kotlin", "firebase"], url: "https://github.com/hirushabhashitha", demo: "" },
  { name: "UrbanEats", description: "Food ordering and management system with a real-time cart, feedback module and an admin dashboard for menu, inventory and order tracking.", language: "PHP" as string | null, stars: 0, topics: ["php", "mysql", "javascript"], url: "https://github.com/hirushabhashitha", demo: "" },
];
