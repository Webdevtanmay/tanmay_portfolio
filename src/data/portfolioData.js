// Personalized Portfolio Data for Tanmay Bodkhe based on Uploaded Resume

export const personalInfo = {
  name: "Tanmay Bodkhe",
  roles: [
    "Frontend Developer",
    "MERN Stack Developer",
    "Full Stack Developer"
  ],
  tagline: "Crafting high-performance web applications and seamless digital user experiences with modern full-stack architectures.",
  description: "A dedicated Full Stack Developer with strong proficiency in Frontend development and hands-on experience in Backend technologies such as Node.js, Express.js, MySQL, and MongoDB. Skilled in building responsive, user-friendly interfaces using React and developing secure, scalable REST APIs. Committed to writing clean, maintainable code, continuously learning modern technologies, and delivering high-performance, optimized, and user-centric digital experiences.",
  resumeUrl: "/Tanmay_Ajinath_Bodkhe_Resume.pdf",
  socials: {
    github: "https://github.com/Webdevtanmay",
    linkedin: "https://www.linkedin.com/in/tanmay-bodkhe/",
    email: "tanmaybodkhe491@gmail.com",
    mobile: "+91 7028455089",
    location: "Pune, Maharashtra, India"
  }
};

export const aboutData = {
  paragraphs: [
    "I am a dedicated Full Stack Developer with strong proficiency in Frontend development and hands-on experience in Backend technologies such as Node.js, Express.js, MySQL, and MongoDB.",
    "I am highly skilled in building responsive, user-friendly interfaces using React and developing secure, scalable REST APIs.",
    "I am deeply committed to writing clean, maintainable code, continuously learning modern technologies, and delivering high-performance, optimized, and user-centric digital experiences."
  ],
  objective: "I am looking for an opportunity where I can contribute to real-world software projects, improve my technical expertise, collaborate with experienced developers, and build scalable web applications while continuously learning modern technologies.",
  languages: [
    { name: "English", fluency: "Professional" },
    { name: "Marathi", fluency: "Native" },
    { name: "Hindi", fluency: "Professional" }
  ],
  certifications: [
    "Full Stack Development with Node.js",
    "MERN Stack Application Development"
  ]
};

export const educationData = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Zeal Institute",
    duration: "2024 - 2026 (Currently Pursuing)",
    status: "Appearing",
    grade: "appearing",
    university: "SPPU"
  },
  {
    degree: "Bachelor of Computer Science (BCS)",
    institution: "B.P.H.E. Society’s Ahmednagar College",
    duration: "2021 - 2024",
    status: "Completed",
    grade: "78.05%",
    university: "SPPU"
  },
  {
    degree: "Higher Secondary Certificate (HSC)",
    institution: "Mahendra Madhukar Ware Junior College",
    duration: "2020 - 2021",
    status: "Completed",
    grade: "82.83%",
    university: "State Board"
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Shrikant Premraj Gugale High School",
    duration: "2018 - 2019",
    status: "Completed",
    grade: "73.60%",
    university: "State Board"
  }
];

export const skillsData = [
  {
    category: "Frontend",
    description: "Building responsive, modern, and interactive user interfaces.",
    skills: [
      { name: "HTML5", level: "95%", description: "Semantic structure & web standards" },
      { name: "CSS3", level: "90%", description: "Flexbox, Grid, animations & modern styling" },
      { name: "Bootstrap", level: "95%", description: "Responsive grid systems & UI components" },
      { name: "JavaScript", level: "90%", description: "ES6+, async programming & DOM logic" },
      { name: "React.js", level: "88%", description: "Component architecture, hooks & SPA state" }
    ]
  },
  {
    category: "Backend",
    description: "Developing robust, scalable server-side logic and RESTful APIs.",
    skills: [
      { name: "Node.js", level: "85%", description: "Event-driven asynchronous server runtime" },
      { name: "Express.js", level: "85%", description: "REST APIs, routing & middleware services" }
    ]
  },
  {
    category: "Database",
    description: "Designing efficient data models, queries, and storage solutions.",
    skills: [
      { name: "MongoDB", level: "82%", description: "NoSQL document store & aggregation pipelines" },
      { name: "MySQL", level: "85%", description: "Relational tables, schema design & SQL queries" }
    ]
  },
  {
    category: "Tools & Technologies",
    description: "Version control, API testing platforms, and cloud deployment pipelines.",
    skills: [
      { name: "Git", level: "88%", description: "Distributed version control & branching" },
      { name: "GitHub", level: "88%", description: "Code hosting, reviews & repository management" },
      { name: "Postman", level: "85%", description: "API endpoint testing, debugging & documentation" },
      { name: "Vercel", level: "88%", description: "Automated frontend deployment & serverless hosting" },
      { name: "Render", level: "85%", description: "Cloud app hosting & web service deployments" }
    ]
  }
];

export const projectsData = [
  {
    id: "bhartisetu",
    name: "BhartiSetu – Exam Preparation Portal",
    description: "A comprehensive MERN stack exam preparation portal offering quizzes, score analytics, and unified study material dashboards.",
    features: [
      "Online Quiz Engine & Scorecards",
      "Student Performance Analytics",
      "Comprehensive Study Materials",
      "Interactive Education Interface"
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
    githubUrl: "https://github.com/Webdevtanmay",
    liveUrl: "https://github.com/Webdevtanmay",
    imageType: "civic"
  },
  {
    id: "clinixpay",
    name: "ClinixPay – Medical Billing System",
    description: "Developed a complete medical billing and management system designed to streamline clinical invoices and patient record flows.",
    features: [
      "Medical Billing (Draft-to-Final bill workflow)",
      "Analytics Dashboard (7-day analytics using JWT auth & MongoDB Aggregation)",
      "REST APIs (Validation, error-handling, optimized queries)",
      "Secure Authentication & Reports"
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
    githubUrl: "https://github.com/Webdevtanmay",
    liveUrl: "https://github.com/Webdevtanmay",
    imageType: "chat"
  },
  {
    id: "newsportal",
    name: "News Portal Web Application",
    description: "Designed and built responsive UI pages for a live News Portal during internship at A2Z IT HUB. Focused on fast load speeds and structured layouts.",
    features: [
      "Homepage & Category Pages",
      "Single News Page & Details",
      "Admin Login UI & Dashboard UI",
      "Full mobile responsiveness & UI/UX updates"
    ],
    technologies: ["HTML", "CSS", "Bootstrap", "JavaScript"],
    githubUrl: "https://github.com/Webdevtanmay",
    liveUrl: "https://github.com/Webdevtanmay",
    imageType: "weather"
  },
  {
    id: "ecommerce",
    name: "E-Commerce Platform",
    description: "Constructed a feature-rich online marketplace with advanced product categorization, order tracking, and inventory tools.",
    features: [
      "Secure User Authentication",
      "Shopping Cart & Order Tracking",
      "User Profile Management",
      "Admin Console (Inventory, category, order oversight & data charts)"
    ],
    technologies: ["Node.js", "Express.js", "MySQL", "Bootstrap"],
    githubUrl: "https://github.com/Webdevtanmay",
    liveUrl: "https://github.com/Webdevtanmay",
    imageType: "furniture"
  }
];

export const experienceData = [
  {
    id: 1,
    role: "Web Developer Intern",
    company: "A2Z IT Hub",
    duration: "July – Sept 2025",
    responsibilities: [
      "Designed and developed responsive UI for the News Portal using HTML, CSS, Bootstrap, and JavaScript.",
      "Created Homepage, Category Pages, Admin Dashboard UI, Login UI, and responsive layouts.",
      "Worked on improving user experience and responsive web design."
    ]
  }
];
