export const personalInfo = {
  name: "Sunny Sharma",
  role: "Full Stack Developer",
  taglines: [
    "Full Stack Developer",
    "AI & ML Enthusiast",
    "React.js Craftsman",
    "Node.js Engineer",
    "Problem Solver",
    "Open Source Builder",
  ],
  location: "New Delhi, India",
  email: "sharmasunny1684@gmail.com",
  github: "https://github.com/sharmasunny16",
  linkedin: "https://linkedin.com/in/sunny-sharma-484322306",
  githubUsername: "sharmasunny16",
  about: `I'm a B.Tech Computer Science (AI & ML) student at GTBIT, maintaining an 8.0 CGPA while building full-stack applications that solve real problems. I specialize in the React/Node ecosystem and am passionate about bridging modern web development with AI-powered experiences.`,
  aboutExtra: `Currently seeking Software Development, Web Development, and AI/ML internships where I can contribute meaningfully from day one. I write clean, scalable code and love turning complex problems into elegant, user-friendly products.`,
};

export const skills = {
  Frontend: [
    { name: "React.js", level: 90 },
    { name: "Next.js", level: 75 },
    { name: "JavaScript ES6+", level: 88 },
    { name: "Tailwind CSS", level: 92 },
    { name: "HTML5 / CSS3", level: 95 },
    { name: "Bootstrap", level: 80 },
  ],
  Backend: [
    { name: "Node.js", level: 85 },
    { name: "Express.js", level: 85 },
    { name: "REST APIs", level: 88 },
    { name: "JWT Authentication", level: 82 },
    { name: "MVC Architecture", level: 80 },
  ],
  Databases: [
    { name: "MongoDB", level: 82 },
    { name: "MySQL", level: 75 },
    { name: "PostgreSQL", level: 70 },
  ],
  Tools: [
    { name: "Git & GitHub", level: 90 },
    { name: "VS Code", level: 95 },
    { name: "Postman", level: 85 },
    { name: "Figma", level: 65 },
    { name: "Sentry", level: 70 },
  ],
};

export const techIcons = [
  { label: "React", color: "#61DAFB", symbol: "⚛" },
  { label: "Node.js", color: "#68A063", symbol: "⬡" },
  { label: "MongoDB", color: "#4DB33D", symbol: "🍃" },
  { label: "JS", color: "#F7DF1E", symbol: "JS" },
  { label: "Git", color: "#F05032", symbol: "⎇" },
  { label: "SQL", color: "#336791", symbol: "🗄" },
];

export const projects = [
  {
    id: 1,
    title: "Tomato – Food Delivery Platform",
    description:
      "A complete full-stack food delivery app with user authentication, dynamic cart management, real-time order tracking, and a powerful admin dashboard. Built with production-grade architecture and responsive design.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    github: "https://github.com/sharmasunny16/Food-Delivery-a",
    live: null,
    category: "Full Stack",
    highlight: "Full Stack",
    emoji: "🍕",
    color: "from-orange-500/20 to-red-500/10",
    border: "border-orange-500/20",
    features: ["User Auth", "Cart System", "Order Tracking", "Admin Panel"],
  },
  {
    id: 2,
    title: "UGC Ads Generator",
    description:
      "An AI-powered platform that automatically generates UGC-style advertisements from product and model images. Integrates cutting-edge AI models with a polished React frontend and monitored via Sentry.",
    tech: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Clerk Auth", "Sentry"],
    github: "https://github.com/sharmasunny16/UGC-ads-generator",
    live: null,
    category: "AI / ML",
    highlight: "AI Powered",
    emoji: "🤖",
    color: "from-violet-500/20 to-purple-500/10",
    border: "border-violet-500/20",
    features: ["AI Generation", "Clerk Auth", "PostgreSQL", "Sentry Monitoring"],
  },
  {
    id: 3,
    title: "Student Portfolio & Blog Platform",
    description:
      "A clean, fast portfolio and blogging platform designed specifically for students to showcase their projects, publish technical articles, and build their developer brand online.",
    tech: ["React.js", "Tailwind CSS", "JavaScript"],
    github: "https://github.com/sharmasunny16/Portfolio",
    live: null,
    category: "Frontend",
    highlight: "Frontend",
    emoji: "🎓",
    color: "from-sky-500/20 to-blue-500/10",
    border: "border-sky-500/20",
    features: ["Portfolio Showcase", "Blog System", "Responsive", "Fast Loading"],
  },
];

export const education = [
  {
    degree: "B.Tech — Computer Science & Engineering (AI & ML)",
    institution: "Guru Tegh Bahadur Institute of Technology",
    short: "GTBIT, New Delhi",
    period: "2024 – 2028",
    cgpa: "8.0 CGPA",
    description:
      "Specializing in Artificial Intelligence & Machine Learning with strong fundamentals in Data Structures, Algorithms, DBMS, OS, and Computer Networks. Active member of the college tech community.",
    icon: "🎓",
    color: "from-indigo-500/20 to-purple-500/10",
  },
];

export const experience = [
  {
    role: "Full Stack Developer",
    company: "Self-Directed Projects & Open Source",
    period: "2023 – Present",
    description:
      "Independently designed and developed production-ready web applications. Built scalable backends, integrated third-party APIs, and shipped three complete projects with real-world use cases.",
    skills: ["React.js", "Node.js", "MongoDB", "PostgreSQL", "JWT", "REST APIs"],
    icon: "💻",
    color: "from-indigo-500/20 to-violet-500/10",
  },
  {
    role: "AI/ML Projects",
    company: "GTBIT — Academic Research",
    period: "2024 – Present",
    description:
      "Exploring machine learning fundamentals and building AI-powered applications as part of the AI/ML curriculum. Applied AI to generate UGC-style media in a real product context.",
    skills: ["Python", "ML Concepts", "Data Analysis", "AI APIs"],
    icon: "🧠",
    color: "from-violet-500/20 to-fuchsia-500/10",
  },
];

export const stats = [
  { label: "Projects Built", value: "3+", icon: "🚀" },
  { label: "Technologies", value: "15+", icon: "⚡" },
  { label: "CGPA", value: "8.0", icon: "🎓" },
  { label: "GitHub Repos", value: "10+", icon: "⭐" },
];
