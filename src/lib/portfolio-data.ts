// Single source for the portfolio's copy. Only details Mamatha provided belong here.
export const profile = {
  name: "Mamatha Gangadharuni",
  initials: "MG",
  title: "Aspiring Web Developer | B.Tech Information Technology Student",
  shortTitle: "Aspiring Web Developer",
  tagline: "Building responsive web experiences with creativity, logic and technology.",
  location: "Andhra Pradesh, India",
  email: "mamathagangadharuni18@gmail.com",
  phone: "+91 9052169662",
  phoneHref: "tel:+919052169662",
  linkedin: "https://www.linkedin.com/in/mamatha-gangadharuni-15a9b2382",
  github: "https://github.com/Mamatha-IT",
  about:
    "I am a motivated B.Tech Information Technology student with hands-on experience in developing responsive web applications using HTML5, CSS3, JavaScript and Python. I have a strong interest in web development and enjoy building user-friendly applications that solve practical problems. Through academic projects, internships and technical learning programs, I have developed skills in API integration, SQL, Git, debugging and problem-solving. I am looking for an entry-level Web Developer opportunity where I can apply my technical knowledge, learn new technologies and contribute to a collaborative development team.",
} as const;

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certifications" },
  { id: "contact", label: "Contact" },
] as const;

export const highlights = [
  "B.Tech Information Technology",
  "CGPA: 8.20/10.0",
  "Web Development",
  "Python Programming",
] as const;

export const education = {
  degree: "Bachelor of Technology – Information Technology",
  institution: "Usha Rama College of Engineering and Technology",
  location: "Andhra Pradesh",
  duration: "2023 – 2027",
  cgpa: "8.20/10.0",
  coursework: [
    "Web Development",
    "Python Programming",
    "Database Management",
    "Data Structures",
    "Software Development",
    "Data Analytics",
    "Computer Networks",
    "Cybersecurity Fundamentals",
  ],
} as const;

export const skillGroups = [
  { key: "languages", title: "Programming Languages", skills: ["Python", "Java", "JavaScript (Basic)"] },
  {
    key: "web",
    title: "Web Development",
    skills: ["HTML5", "CSS3", "Responsive Web Design", "DOM Manipulation", "Event Handling"],
  },
  {
    key: "concepts",
    title: "Web Concepts",
    skills: ["API Integration", "HTTP Methods", "HTTP Status Codes", "Client-Server Architecture"],
  },
  {
    key: "tools",
    title: "Database and Development Tools",
    skills: ["SQL", "Git", "GitHub", "Visual Studio Code", "Debugging", "Testing"],
  },
  {
    key: "soft",
    title: "Soft Skills",
    skills: [
      "Communication",
      "Teamwork",
      "Adaptability",
      "Quick Learning",
      "Problem Solving",
      "Logical Thinking",
    ],
  },
] as const;

export type Project = {
  title: string;
  subtitle: string;
  technologies: readonly string[];
  description: readonly string[];
  features: readonly string[];
  showLiveDemo: boolean;
  // null until the real URL is provided; the button then shows as "coming soon".
  demoUrl: string | null;
  repoUrl: string | null;
};

export const projects: readonly Project[] = [
  {
    title: "QuickServe",
    subtitle: "Responsive Web Booking Service",
    technologies: ["HTML", "CSS", "JavaScript", "Python"],
    description: [
      "Developed a responsive web booking service designed to provide a smooth experience across different devices. Built the frontend using HTML, CSS and JavaScript, focusing on interactive forms, responsive layouts and user-friendly navigation.",
      "Developed a Python backend script to process booking requests, handle user input and validate submitted data. Implemented DOM manipulation, event handling and client-side validation to improve user interaction. Combined frontend and backend validation with debugging and testing to improve application reliability.",
    ],
    features: [
      "Responsive user interface",
      "Interactive booking forms",
      "Python backend processing",
      "Client-side validation",
      "User input handling",
      "Debugging and testing",
    ],
    showLiveDemo: true,
    demoUrl: null,
    repoUrl: null,
  },
  {
    title: "Attendance Percentage Calculator",
    subtitle: "Python Application",
    technologies: ["Python"],
    description: [
      "Developed a Python application that calculates students' attendance percentages based on the total classes conducted and classes attended. Used arithmetic operations, conditional statements and input validation to generate accurate results.",
    ],
    features: [
      "Attendance percentage calculation",
      "User input handling",
      "Conditional logic",
      "Input validation",
      "Accurate output generation",
      "Testing multiple scenarios and edge cases",
    ],
    showLiveDemo: false,
    demoUrl: null,
    repoUrl: null,
  },
];

export const experiences = [
  {
    title: "Deloitte Data Analytics Job Simulation",
    type: "Job Simulation",
    points: [
      "Completed practical data problem-solving tasks.",
      "Applied analytical thinking to structured business data.",
    ],
  },
  {
    title: "Infosys Springboard Learning / Internship",
    type: "Learning Program",
    points: [
      "Completed technical learning modules.",
      "Practiced hands-on programming exercises.",
      "Strengthened programming fundamentals.",
    ],
  },
  {
    title: "AICTE Cyber Security Virtual Internship",
    type: "Virtual Internship",
    points: [
      "Completed virtual training in cybersecurity concepts.",
      "Learned secure technology practices.",
      "Developed awareness of responsible technology usage.",
    ],
  },
] as const;

export const certifications = [
  "Data Analytics with Python & Power BI",
  "Deloitte Data Analytics Job Simulation",
  "AWS Fundamentals",
] as const;

export const languages = ["English", "Telugu", "Hindi"] as const;
