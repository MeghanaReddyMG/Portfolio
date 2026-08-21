export const portfolioData = {
  personalInfo: {
    name: "Meghana Reddy MG",
    title: "Java Full Stack Developer",
    subtitle: "Fresher / Entry-Level Developer",
    tagline: "Passionate about building scalable, user-friendly web applications and turning ideas into practical digital solutions.",
    email: "meghanareddy053@gmail.com",
    linkedin: "https://www.linkedin.com/in/meghana-reddy-a80799282",
    github: "https://github.com/MeghanaReddyMG",
    resumeUrl: "/resume.pdf",
  },
  about: {
    bio: "Information Science & Engineering graduate with a strong foundation in Java, Spring Boot, SQL, and React. Passionate about designing robust backend REST APIs and building responsive frontend user interfaces. Dedicated to writing clean, maintainable code, solving algorithmic challenges, and continuously learning emerging full stack technologies.",
    quickFacts: [
      { id: "role", label: "Role", value: "Java Full Stack Developer" },
      { id: "focus", label: "Focus", value: "Full Stack Development" },
      { id: "stack", label: "Primary Stack", value: "Java + Spring Boot + React" },
      { id: "interests", label: "Interests", value: "Web Applications / Backend / APIs" }
    ]
  },
  education: [
    {
      year: "2022 - 2026",
      degree: "B.E. in Information Science & Engineering",
      institution: "Sri Sairam College of Engineering, Bengaluru",
      grade: "CGPA: 8.74"
    },
    {
      year: "2021",
      degree: "II PUC (Science)",
      institution: "Sri Basaveshwara PU College, Davangere",
      grade: "Percentage: 88.83%"
    },
    {
      year: "2019",
      degree: "SSLC",
      institution: "Vasavi English Medium High School, Challakere",
      grade: "Percentage: 90.24%"
    }
  ],
  skills: {
    languages: [
      { name: "Java", level: "Core", desc: "OOP, Exceptions, Collections, Multithreading." },
      { name: "JavaScript", level: "Intermediate", desc: "ES6+, DOM, asynchronous requests." },
      { name: "Python", level: "Intermediate", desc: "Scripting, syntax structures, automation libraries." },
      { name: "C", level: "Familiar", desc: "Procedural structures, pointer basics." }
    ],
    backend: [
      { name: "Spring Boot", level: "Intermediate", desc: "MVC, Dependency Injection, Controller routing." },
      { name: "JDBC", level: "Core", desc: "Connecting servers with databases, statement handling." },
      { name: "REST APIs", level: "Core", desc: "Designing REST endpoints, request formatting." },
      { name: "Node.js (Basics)", level: "Familiar", desc: "Understanding basic javascript runtime utilities." }
    ],
    frontend: [
      { name: "HTML5", level: "Core", desc: "Semantic layout, elements, web accessibility." },
      { name: "CSS3", level: "Core", desc: "Flexbox, Grid, custom layout stylings." },
      { name: "JavaScript", level: "Intermediate", desc: "ES6 syntax, DOM manipulation." },
      { name: "React.js (Basics)", level: "Familiar", desc: "Building modular components, simple state hooks." }
    ],
    database: [
      { name: "MySQL", level: "Intermediate", desc: "Relational modeling, tables, performance." },
      { name: "SQL", level: "Intermediate", desc: "Queries, left/right joins, aggregates." },
      { name: "MongoDB", level: "Familiar", desc: "Document-based NoSQL database, collections, CRUD." },
      { name: "NoSQL", level: "Familiar", desc: "Understanding non-relational document stores." }
    ],
    tools: [
      { name: "Git", level: "Core", desc: "Version control, branching, committing." },
      { name: "GitHub", level: "Core", desc: "Remote repositories, PRs, issue logs." },
      { name: "Maven", level: "Core", desc: "Dependency resolution, project build lifecycles." },
      { name: "Postman", level: "Core", desc: "API endpoint manual validation and suites." },
      { name: "Eclipse", level: "Core", desc: "IDE for Java compile, debug and run." },
      { name: "VS Code", level: "Core", desc: "IDE for frontend code, scripting, markdown." }
    ]
  },
  whatICanBuild: [
    {
      title: "Full Stack Applications",
      desc: "Modern web applications using React, Java, and Spring Boot.",
      icon: "Layers"
    },
    {
      title: "REST APIs",
      desc: "Backend APIs for connecting frontend applications with databases and services.",
      icon: "Cpu"
    },
    {
      title: "Database Applications",
      desc: "Data-driven applications using SQL and MySQL schemas.",
      icon: "Database"
    },
    {
      title: "Responsive Web Interfaces",
      desc: "Clean, responsive interfaces that work across desktop, tablet, and mobile devices.",
      icon: "Monitor"
    }
  ],
  currentlyLearning: {
    stack: ["Spring Boot", "React", "Docker", "DSA", "System Design"],
    text: "Continuously learning, building, and improving as a software developer."
  },
  projects: [
    {
      id: "proj-multivendor",
      category: "Full Stack",
      name: "Multi-Vendor E-Commerce System",
      shortDesc: "A full-stack multi-vendor e-commerce platform built with Java and Spring Boot, featuring secure authentication, role-based access, product management, shopping cart, order processing, and RESTful APIs.",
      imageText: "🛍️ Multi-Vendor E-Commerce",
      technologies: ["Java", "Spring Boot", "MySQL", "REST APIs"],
      keyFeatures: [
        "Secure Role-Based Access Control (Admin, Vendor, Customer)",
        "Vendor Product Management & Storefronts",
        "Interactive Shopping Cart & Order Processing APIs",
        "Stateless Session Management with JWT",
        "Relational Inventory Synchronization"
      ],
      github: "https://github.com/MeghanaReddyMG",
      liveDemo: "https://github.com/MeghanaReddyMG",
      modalDetails: {
        problem: "Establishing a unified commerce platform where multiple independent vendors can manage their inventory while customers experience a single, streamlined checkout session.",
        solution: "Designed a clean backend structure where vendors have restricted dashboard permissions to their catalog, while customers query a consolidated search model. Built with Spring Boot REST controllers and MySQL persistence.",
        challenges: "Synchronizing vendor stock tables concurrently during checkout to prevent duplicate inventory deductions.",
        whatILearned: "Deepened understanding of database isolation levels, concurrent transactions, and roles-based spring filters."
      }
    },
    {
      id: "proj-student-performance",
      category: "Backend",
      name: "Student Performance Analytics System",
      shortDesc: "A Java-based academic management system that uses JDBC and MySQL to manage student records, attendance, grades, and performance analytics with automated academic reports.",
      imageText: "📊 Academic Performance",
      technologies: ["Java", "JDBC", "MySQL"],
      keyFeatures: [
        "Student Academic Record CRUD Operations",
        "Grade Tracking & GPA Calculations",
        "Attendance Logs & Aggregations",
        "Automated Report Generation",
        "Raw JDBC Connection Pool Management"
      ],
      github: "https://github.com/MeghanaReddyMG",
      liveDemo: "https://github.com/MeghanaReddyMG",
      modalDetails: {
        problem: "Institutions require database systems to compute performance aggregates, track attendance, and generate reports without overhead frameworks.",
        solution: "Developed a pure Java engine using JDBC drivers to perform transaction logic directly against a MySQL server. Written clean SQL queries and joins.",
        challenges: "Managing manual SQL database connections, handling statement resource leaks, and handling transaction rollbacks during bulk grade inserts.",
        whatILearned: "Mastered direct JDBC workflows, raw SQL execution, transaction commits/rollbacks, and standard database connection pooling."
      }
    },
    {
      id: "proj-deepfake-detection",
      category: "AI / Python",
      name: "Deepfake Detection System",
      shortDesc: "An AI-powered deepfake detection system that uses computer vision and CNN-based deep learning models to identify manipulated images and videos and present prediction results through an interactive interface.",
      imageText: "🛡️ Deepfake Detection",
      technologies: ["Python", "OpenCV", "TensorFlow", "Deep Learning"],
      keyFeatures: [
        "Computer Vision Preprocessing (OpenCV)",
        "Convolutional Neural Network (CNN) Model",
        "Real-Time Image & Video Validation",
        "Prediction Probability Visualizer",
        "Interactive Python Web UI"
      ],
      github: "https://github.com/MeghanaReddyMG",
      liveDemo: "https://github.com/MeghanaReddyMG",
      modalDetails: {
        problem: "The rapid spread of manipulated synthetic media (deepfakes) requires automated, high-accuracy classification systems to verify visual authenticity.",
        solution: "Created an end-to-end detection pipeline that crops faces using OpenCV cascades and passes them into a TensorFlow-trained CNN model. Displays detection probabilities via a web client interface.",
        challenges: "Optimizing video frame extraction to maintain high frame-per-second (FPS) throughput during real-time classification.",
        whatILearned: "Experienced training deep learning models, configuring CNN pooling layers, and building real-time media ingestion layers using OpenCV."
      }
    }
  ],
  journey: [
    {
      year: "2023",
      title: "Started Programming Journey",
      description: "Discovered a passion for programming. Learned fundamental concepts such as variables, control structures, and simple algorithms."
    },
    {
      year: "2024",
      title: "Java + OOP + SQL",
      description: "Dove deep into Core Java. Mastered Object-Oriented principles, relational database designs, collections, and structural queries."
    },
    {
      year: "2025",
      title: "Frontend + Backend + REST APIs",
      description: "Acquired database design skills (SQL, MySQL) alongside front-end React layouts and Spring Boot REST API controller integrations."
    },
    {
      year: "2026",
      title: "Java Full Stack Development",
      description: "Focused on combining backend services with interactive frontend dashboards. Completed full stack projects."
    },
    {
      year: "Present",
      title: "Seeking Software Opportunities",
      description: "Building projects, refining full stack applications, and preparing for software development opportunities."
    }
  ],
  publications: [
    {
      title: "Guarding Against the Invisible Threats: Insights Into Cyber Security Risks and Solutions",
      journal: "International Journal of Advanced Trends in Engineering and Management",
      meta: "ISSN (online): 2583-7052",
      type: "Journal Publication"
    },
    {
      title: "Falsifyx: Guarding Truth in the Age of Synthetic Media",
      journal: "International Journal of Innovative Research in Information Security",
      meta: "ISSN (online): 2349-7017",
      type: "Journal Publication"
    }
  ],
  certifications: [
    { name: "Microsoft Certified: Azure Fundamentals (AZ-900)", issuer: "Microsoft", date: "2024" },
    { name: "NPTEL Database Management Systems (DBMS)", issuer: "NPTEL", date: "2023" },
    { name: "Java Foundation Certification", issuer: "Infosys Springboard", date: "2023" },
    { name: "Front End Web Developer", issuer: "Infosys Springboard", date: "2024" },
    { name: "Infosys Applied Generative AI Certification", issuer: "Infosys Springboard", date: "2024" }
  ]
};
