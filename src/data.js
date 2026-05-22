export const personal = {
  name: "Katren Nader",
  role: "Backend Developer",
  email: "katrennader16@gmail.com",
  linkedin: "https://www.linkedin.com/in/katren-nader-a01267320/",
  github: "https://github.com/katrennader",
  Resume : "https://drive.google.com/file/d/1mJXUE-RMQ_hDa1-OH8-gyOTSMVR7tB87/view?usp=sharing",
  codeforces : "https://codeforces.com/profile/katren_12nader",
  photo: "/image11.jpeg", // hero image from public/image1.jpeg
  // GitHub avatar for the About section:
  // https://github.com/katrennader.png
  avatar: "https://github.com/katrennader.png",
  location: "Cairo, Egypt",
  university: "Cairo University — FCAI",
  available: true,
  summary:
    "A third-year Computer Science & Artificial Intelligence student at Cairo University and aspiring Software Engineer with a strong passion for backend development, programming, and problem-solving. Skilled in Node.js, Express.js, RESTful APIs, and database management (MongoDB, SQL , Redis), with hands-on experience building secure, authentication-based backend systems. Also skilled in Java, C++, Python, Typescript and JavaScript with a solid foundation in data structures, algorithms, and competitive programming.",
};

export const skills = {
  backend: ["Node.js", "Express.js", "REST APIs", "JWT Auth", "OAuth2", "WebSockets"],
  databases: ["MongoDB", "Redis", "SQL", "Mongoose"],
  languages: ["JavaScript", "Python", "Java", "C++" , "TypeScript"],
  tools: ["Git", "GitHub", "Postman", "Linux", "Docker"],
  Frontend_Basics: ["HTML", "CSS"],
};

export const projects = [
  {
    id: 1,
    title: "Code Together",
    description:
      "A collaborative code execution platform supporting multiple programming languages (Python, C++, Node.js) with real-time features. Users can write, share, and execute code in rooms, view outputs, and collaborate instantly.",
    tags: ["Node.js", "Express.js", "MongoDB", "Redis", "Socket.io"],
    github: "https://github.com/katrennader/Code-Together-Project-",
    live: null,
    featured: true,
    icon: "🧑‍💻",
  },
  {
    id: 2,
    title: "Event Online Hub",
    description:
      "A platform for managing events with three roles: Admin (full control), Organizer (manage own events), Attendee (view and join events).",
    tags: ["Node.js", "Express.js", "MongoDB", "JWT"],
    github: "https://github.com/katrennader/Event-Online-Hub", 
    live: null,
    featured: true,
    icon: "📅",
  },
  {
    id: 3,
    title: "Task Manager App",
    description:
      "Sign Up / Sign In with JWT authentication. Add, edit, delete, and complete tasks. Filter tasks by completed or uncompleted status.",
    tags: ["Node.js", "Express.js", "MongoDB", "JWT"],
    github: "https://github.com/katrennader/task-manager",
    live: null,
    featured: false,
    icon: "✅",
  },
  {
    id: 4,
    title: "Food Website",
    description:
      "A responsive website built using HTML and CSS. Features a nice layout, easy navigation, and highlights different meals and menus in a simple, attractive way.",
    tags: ["HTML", "CSS"],
    github: "https://github.com/katrennader/Front-end-projects/tree/main/Food_Website", 
    live: null,
    featured: false,
    icon: "🍽️",
  },
  {
    id: 5,
    title: "Netflix Clone",
    description:
      "Clone version of Netflix website .It features most of the main features from the original Netflix website. I focused on clean layout, used Flexbox for structure, and made it fully responsive to work well on all screen sizes ",
    tags: ["HTML", "CSS"],
    github: "https://github.com/katrennader/Front-end-projects/tree/main/Netflix_clone", 
    live: null,
    featured: false,
    icon: "🎥",
  },
];



export const experience = [
  {
    role: "Backend Developer",
    company: "Freelance / Personal Projects",
    period: "2024 — Present",
    type: "active",
    bullets: [
      "Built and deployed multiple REST API systems using Node.js and Express",
      "Implemented secure authentication flows with JWT and OAuth2",
      "Designed Database schemas and optimized queries for performance",
      "Developed real-time features using Socket.io and Redis pub/sub",
    ],
  },
  {
    role: "CS & AI Student",
    company: "Cairo University — FCAI",
    period: "Sep 2023 — Jun 2027",
    type: "education",
    bullets: [
      "Bachelor's degree in Computer Science & Artificial Intelligence",
      "Strong foundation in DSA, algorithms, and problem-solving",
      "Continuously expanding expertise through real-world projects",
      "participating in Student Activities and Volunteering programs",
    ],
  },
];

export const volunteering = [
  {
    role: "Alumni & Volunteer",
    org: "ALX Egypt",
    period: "Aug 2024 — Present",
    location: "Cairo, Egypt",
    description: "Actively contributed to community initiatives and supported the learning journey of peers through mentorship and engagement.",
    icon: "🌍",
  },
  {
    role: "Internal Manager",
    org: "Game Development Student Activity — Cairo University",
    period: "Oct 2025 — Dec 2025",
    location: "Cairo, Egypt",
    description: "Coordinated committees and managed internal operations for the Game Development student activity at Cairo University.",
    icon: "🎮",
  },
  {
    role: "HR Member",
    org: "Star Union Student Activity — Cairo University",
    period: "Nov 2024 — Dec 2025",
    location: "Cairo, Egypt",
    description: "Supported onboarding and performance tracking across committees. Gained experience in HR, teamwork, and student engagement.",
    icon: "⭐",
  },
  {
    role: "Team Member",
    org: "Aspire Leadership Program",
    period: "Aug 2024 — Jan 2025",
    location: "Cairo, Egypt",
    description: "Participated in a 6-month leadership program focused on communication, teamwork, and problem-solving.",
    icon: "🚀",
  },
];

export const certifications = [
  {
    name: "Aspire Leadership Program",
    issuer: "Aspire Institute",
    date: "Aug 2024",
    verified: true,
    link: "https://github.com/katrennader/certifications/blob/main/katren_nader_alp_2024_certificate_of_completion.pdf",
  },
  {
    name: "AI Augmented Professional Development Skills",
    issuer: "ALX Africa",
    date: "Aug 2024",
    verified: true,
    link: "https://github.com/katrennader/certifications/blob/main/ALX%20certificate.pdf",
  },
  {
    name: "The Principles of Clean Code",
    issuer: "MaharaTech — ITIMooca",
    date: "Feb 2024",
    verified: true,
    link: "https://github.com/katrennader/certifications/blob/main/_Course_Certificate_En.pdf",
  },
];