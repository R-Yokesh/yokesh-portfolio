export const personalInfo = {
  name: "Yokesh R",
  title: "Full-Stack Software Engineer",
  email: "yokeshravichandran10@gmail.com",
  phone: "+91 6369539459",
  linkedin: "https://linkedin.com/in/yokesh-r-902a01285",
  github: "https://github.com/R-Yokesh",
  location: "Chennai, India",
  summary: "Results-driven Software Engineer with 2 years of experience developing scalable full-stack web applications using React.js, JavaScript, TypeScript, and Node.js. Strong expertise in building role-based access control (RBAC) systems, secure authentication using JWT, and real-time applications with Firebase. Experienced in REST API integration, payment gateway implementation (Razorpay), and performance optimization.",
};

export const skills = [
  {
    category: "Programming Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "Java"]
  },
  {
    category: "Frontend Development",
    items: ["React.js (Vite, CRA)", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "Material UI (MUI)", "Responsive Design", "Framer Motion"]
  },
  {
    category: "Backend Development",
    items: ["Node.js", "Express.js", "REST APIs", "JWT Authentication", "API Security", "Middleware Design"]
  },
  {
    category: "Databases",
    items: ["MySQL", "MongoDB", "Firebase Firestore", "NoSQL"]
  },
  {
    category: "Tools & Methods",
    items: ["Git/GitHub", "Postman", "Swagger", "Jira", "Agile/Scrum", "CI/CD Basics", "FileZilla", "Unit Testing"]
  }
];

export const experience = [
  {
    company: "Kartoffel Technologies LLP",
    role: "Junior Software Engineer",
    duration: "Jun 2024 – Apr 2026",
    location: "Chennai, India",
    points: [
      "Engineered and enhanced React.js-based web applications using component-driven architecture, improving UI responsiveness and reducing page load time through lazy loading and code splitting.",
      "Integrated 15+ RESTful APIs using Axios with centralized interceptors for JWT authentication, authorization, and error handling, enabling seamless frontend-backend data flow.",
      "Implemented role-based access control (RBAC) and secure authentication workflows across 3 production portals, reducing unauthorized access attempts.",
      "Optimized application performance and resolved 20+ production-level bugs, improving application stability and user retention.",
      "Collaborated with cross-functional teams (designers, backend, QA) in Agile/Scrum sprints (2-week cycles) to deliver scalable and maintainable features on schedule.",
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "RCM Hire",
    subtitle: "Multi-Role Job Portal (Admin | Employer | Candidate)",
    description: "Production-grade multi-portal system with authentication, real-time chat, and payment gateway integration.",
    fullDescription: "Architected and developed Admin, Employer, and Candidate portals using React (Vite) with RBAC, protected routing, and scalable component structure serving 1000+ active users.",
    tags: ["React", "Vite", "Firebase", "Razorpay", "JWT", "Node.js", "RBAC"],
    highlights: [
      "1000+ active users",
      "30+ REST APIs integrated",
      "Real-time chat with Firestore",
      "40% code reduction via components",
      "Complete job lifecycle",
      "Razorpay payment integration",
      "Subscription & credit system"
    ],
    keyFeatures: [
      "Multi-portal architecture with RBAC",
      "Real-time chat using Firebase Auth & Firestore",
      "Razorpay payment gateway for subscriptions",
      "Job posting, onboarding, and application tracking",
      "Analytics dashboards",
      "Centralized Axios interceptors for auth"
    ]
  },
  {
    id: 2,
    title: "Clashups",
    subtitle: "Multi-Role Competition Platform (Admin | Participant | Judge | Website)",
    description: "Scalable competition platform with role-based portals, public website, and secure payment integration.",
    fullDescription: "Designed and developed Admin, Participant, and Judge portals with RBAC, authentication, and protected routes for 3 distinct user roles with end-to-end competition lifecycle.",
    tags: ["React", "RBAC", "Razorpay", "REST APIs", "Authentication"],
    highlights: [
      "3 role-based portals",
      "Full competition lifecycle",
      "Public website integration",
      "Real-time updates",
      "Event creation & management",
      "Judge assignment & scoring",
      "Result publishing system"
    ],
    keyFeatures: [
      "Complete competition workflow",
      "Admin portal for event management",
      "Participant registration with payments",
      "Judge scoring interface",
      "Winner announcement pages",
      "Razorpay payment processing"
    ]
  },
  {
    id: 3,
    title: "Sherif Moves",
    subtitle: "Dance Learning Platform (5 Role-Based Portals)",
    description: "Built 5 role-based React portals for an end-to-end education management platform with live sessions and payment integration.",
    fullDescription: "Developed Admin, Branch Admin, Tutor, and Student portals using React (Vite) with RBAC, protected routing, and role-specific layouts across all 5 applications.",
    tags: ["React", "Vite", "Agora RTC", "Razorpay", "JWT", "Firebase", "Real-time"],
    highlights: [
      "5 role-based portals",
      "Live video with Agora RTC",
      "Subscription plans (quarterly, half-yearly, yearly)",
      "Reusable component library",
      "Public website with enrollment",
      "Centralized API service",
      "Session lock context management"
    ],
    keyFeatures: [
      "Agora RTC for live video sessions",
      "Multiple subscription tiers",
      "Branch admin hierarchy",
      "Student batch management",
      "Tutor scheduling and live classes",
      "Automated student provisioning",
      "Responsive design across devices"
    ]
  },
  {
    id: 4,
    title: "Business Websites",
    subtitle: "Interllekt & Triple-E Corporate Sites",
    description: "Responsive business websites with modern UI/UX, animations, and API integrations.",
    fullDescription: "Built fully responsive websites with modern UI/UX design and cross-device compatibility (mobile, tablet, desktop).",
    tags: ["React", "Tailwind CSS", "EmailJS", "Animations", "Responsive"],
    highlights: [
      "Mobile-first responsive design",
      "Parallax scrolling effects",
      "Interactive UI components",
      "EmailJS contact forms",
      "Cross-browser compatible",
      "Performance optimized",
      "SEO-friendly structure"
    ],
    keyFeatures: [
      "Modern UI/UX design",
      "Smooth animations & transitions",
      "Contact forms with EmailJS",
      "Dynamic content sections",
      "Gallery with effects",
      "Testimonial sections"
    ]
  },
  {
    id: 5,
    title: "HCL Emailer Templates",
    subtitle: "Enterprise Email Campaign Templates",
    description: "Responsive email templates for marketing campaigns compatible with all major email clients.",
    tags: ["HTML", "CSS", "Email", "Responsive", "Outlook"],
    highlights: [
      "Multi-client compatible",
      "Table-based responsive layouts",
      "Outlook & Gmail optimized",
      "Apple Mail support",
      "AMP for Email support",
      "Testing across platforms",
      "Archive of 10+ templates"
    ],
    keyFeatures: [
      "Responsive email design",
      "Inline CSS for compatibility",
      "Cross-platform rendering",
      "Mobile-optimized layouts",
      "Dark mode support"
    ]
  }
];

export const education = [
  {
    university: "Kongu Engineering College, Perundurai, Erode",
    degree: "Master of Computer Applications (MCA)",
    year: "2024"
  },
  {
    university: "MGR Arts and Science College, Hosur",
    degree: "Bachelor of Computer Applications (BCA)",
    year: "2022"
  }
];

export const academicProjects = [
  {
    title: "Early Lung Cancer Prediction using Artificial Intelligence - A Survey",
    description: "Research paper and implementation for early lung cancer prediction using ML algorithms.",
    highlight: "Published at IEEE ICCCI 2024 with 92% prediction accuracy",
    tags: ["Machine Learning", "Python", "Healthcare", "AI/ML"]
  },
  {
    title: "Medical & Generals Management System",
    description: "Complete inventory and billing system for medical and general stores.",
    highlight: "Full MERN stack (MongoDB, Express, React, Node.js) implementation",
    tags: ["MERN", "REST APIs", "MongoDB", "React"]
  }
];

export const languages = [
  { language: "English", proficiency: "Professional" },
  { language: "Tamil", proficiency: "Native" },
  { language: "Telugu", proficiency: "Basic" }
];

export const socialLinks = [
  { platform: "GitHub", url: "https://github.com/R-Yokesh", icon: "github" },
  { platform: "LinkedIn", url: "https://linkedin.com/in/yokesh-r-902a01285", icon: "linkedin" },
  { platform: "Email", url: "mailto:yokeshravichandran10@gmail.com", icon: "mail" }
];