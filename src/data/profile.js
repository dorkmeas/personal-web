export const profile = {
  name: "Dork Meas",
  username: "DorkMeas",
  role: "Computer Science Student · Aspiring Software Engineer",
  headline: "Building thoughtful software, one system at a time.",
  location: "Cambodia",
  bio: "I’m a Computer Science student interested in backend engineering, full-stack development, databases, and software architecture. I enjoy understanding how systems work and turning ideas into maintainable software.",
  github: "https://github.com/DorkMeas",
  website: "https://dorkmeas.github.io",
  // Add your public contact email here when ready.
  email: "",
  education: [
    { institution: "Preah Sihamoniraja Buddhist University", program: "Computer Science", detail: "Year 3 · Cambodia" },
    { institution: "PUC-IFL Olympic Campus 2", program: "English Studies", detail: "Level 8" }
  ]
};

export const skillGroups = [
  { title: "Languages", items: ["Java", "JavaScript", "PHP", "Python", "C", "C++", "C#", "Kotlin", "Dart", "Rust"] },
  { title: "Backend & Frameworks", items: ["Laravel", "ASP.NET Core", "Spring Boot", "Node.js", "REST API"] },
  { title: "Data & Infrastructure", items: ["MySQL", "PostgreSQL", "SQLite", "SQL Server", "Docker", "Linux", "Git"] },
  { title: "Frontend", items: ["HTML", "CSS", "React", "Vue.js", "Bootstrap", "Responsive UI"] }
];

export const projects = [
  {
    name: "ReanClass",
    category: "Education",
    status: "Concept / In Development",
    description: "An education platform concept focused on accessible learning resources, classes, teachers, study groups, and structured learning content.",
    stack: ["Web Platform", "Education Technology", "JSON"],
    href: "https://reanclass.eu.org",
    repo: ""
  },
  {
    name: "Lokka",
    category: "Social",
    status: "In Development",
    description: "A social networking platform exploring user profiles, posts, interactions, authentication, and a maintainable backend architecture.",
    stack: ["Laravel", "PHP", "PostgreSQL"],
    href: "",
    repo: ""
  },
  {
    name: ".MEAS Blog",
    category: "Web",
    status: "Learning Project",
    description: "A PHP and MySQL blog project exploring authentication, CRUD workflows, PDO, sessions, cookies, and dark mode.",
    stack: ["PHP", "MySQL", "PDO", "Bootstrap"],
    href: "",
    repo: ""
  },
  {
    name: "WingMall",
    category: "Commerce",
    status: "MVP / Learning Project",
    description: "An e-commerce marketplace concept with customer, staff, and administration workflows backed by a relational database.",
    stack: ["PHP", "MySQL", "Bootstrap"],
    href: "",
    repo: ""
  },
  {
    name: "Java PSBU",
    category: "Academic",
    status: "Academic Repository",
    description: "University Java programming exercises and source code covering object-oriented programming and core application concepts.",
    stack: ["Java", "OOP", "JDBC"],
    href: "https://github.com/DorkMeas/java-psbu",
    repo: "https://github.com/DorkMeas/java-psbu"
  }
];

export const navigation = [
  ["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["GitHub", "#github"], ["Contact", "#contact"]
];