// Personalized Portfolio Data for Tanmay Bodkhe based on Uploaded Resume

export const personalInfo = {
  name: "Tanmay Bodkhe",
  roles: [
    "Full Stack Developer",
    "MERN Stack Developer",
    "Freelance Developer"
  ],
  tagline: "Crafting high-performance web applications and seamless digital user experiences with modern full-stack architectures.",
  description: "Dedicated Full Stack Developer with hands-on experience in React.js, Node.js, Express.js, MongoDB, and MySQL. Skilled in building responsive web applications, developing secure REST APIs, and delivering scalable, user-friendly solutions. Passionate about writing clean code, learning modern technologies, and solving real-world problems.",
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
    "Dedicated Full Stack Developer with hands-on experience in React.js, Node.js, Express.js, MongoDB, and MySQL.",
    "Skilled in building responsive web applications, developing secure REST APIs, and delivering scalable, user-friendly solutions.",
    "Passionate about writing clean code, learning modern technologies, and solving real-world problems."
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
    duration: "Passing 2026",
    status: "Completed",
    grade: "70.70%",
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
    duration: "Passing 2021",
    status: "Completed",
    grade: "82.83%",
    university: "State Board"
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Shrikant Premraj Gugale High School",
    duration: "Passing 2019",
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
      { name: "React.js", level: "90%", description: "Component architecture, hooks & SPA state" },
      { name: "JavaScript", level: "92%", description: "ES6+, async programming & DOM logic" },
      { name: "HTML & CSS", level: "95%", description: "Semantic structure, Flexbox, Grid & modern styling" },
      { name: "Bootstrap", level: "95%", description: "Responsive grid systems & UI components" },
      { name: "EJS", level: "85%", description: "Embedded JavaScript templating engine" }
    ]
  },
  {
    category: "Backend",
    description: "Developing robust, scalable server-side logic and RESTful APIs.",
    skills: [
      { name: "Node.js", level: "88%", description: "Event-driven asynchronous server runtime" },
      { name: "Express.js", level: "88%", description: "REST APIs, routing & middleware services" }
    ]
  },
  {
    category: "Database",
    description: "Designing efficient data models, queries, and storage solutions.",
    skills: [
      { name: "MongoDB", level: "85%", description: "NoSQL document store & aggregation pipelines" },
      { name: "MySQL", level: "85%", description: "Relational tables, schema design & SQL queries" }
    ]
  },
  {
    category: "Tools & Technologies",
    description: "Version control, API testing platforms, and cloud deployment pipelines.",
    skills: [
      { name: "Git & GitHub", level: "90%", description: "Distributed version control & repository management" },
      { name: "Postman", level: "88%", description: "API endpoint testing, debugging & documentation" },
      { name: "Vercel", level: "90%", description: "Automated frontend deployment & serverless hosting" },
      { name: "Render", level: "88%", description: "Cloud app hosting & web service deployments" }
    ]
  }
];

export const projectsData = [
  {
    id: "clinixpay",
    name: "ClinixPay – Medical Billing System",
    description: "Developed a complete medical billing module with Draft-to-Final bill workflow using Node.js, Express.js, and MongoDB.",
    features: [
      "Draft-to-Final bill workflow module",
      "Customer-wise 7-day analytics dashboard using JWT auth & MongoDB Aggregation",
      "Date-wise amount calculations",
      "Secure REST APIs with validation, error-handling & optimized database queries"
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
    githubUrl: "https://github.com/Webdevtanmay",
    liveUrl: "https://github.com/Webdevtanmay",
    imageType: "chat"
  },
  {
    id: "bhartisetu",
    name: "BhartiSetu – MERN Exam Platform",
    description: "Developed a full-stack examination platform using React.js, Node.js, Express.js, and MongoDB.",
    features: [
      "JWT authentication & Role-based access control",
      "Interactive quizzes & notifications engine",
      "Admin dashboard & student performance analytics",
      "Responsive UI & integrated secure REST APIs with MongoDB Atlas"
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
    githubUrl: "https://github.com/Webdevtanmay",
    liveUrl: "https://github.com/Webdevtanmay",
    imageType: "civic"
  },
  {
    id: "newsportal",
    name: "News Portal Web Application",
    description: "Designed and developed responsive UI for the News Portal using HTML, CSS, Bootstrap, and JavaScript during internship at A2Z IT Hub.",
    features: [
      "Responsive UI design & layouts",
      "Homepage & Category Pages",
      "Single News Page & Details",
      "Admin Login UI & Dashboard UI"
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
      "Admin Console (Inventory & order oversight)"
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
    role: "Freelance Full Stack Developer",
    company: "StudentLancer",
    duration: "July 2026 – Present",
    responsibilities: [
      "Developing full-stack web applications using MongoDB, Express.js, React.js, and Node.js based on client requirements.",
      "Building scalable RESTful APIs and clean responsive front-end user interfaces.",
      "Delivering customized web solutions tailored to client specifications."
    ]
  },
  {
    id: 2,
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
