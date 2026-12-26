export const github = "https://github.com/Bittu-kumar-729";

export const site = "https://bittu-kumar-729.github.io/";

export const contact = {
  email: "bittukumar629929@gmail.com",
  phone: "+91 6203974227",
  telephone: "+916203974227",
  linkedin: "https://www.linkedin.com/in/bittu-kumar-773b20267/",
  location: "Vaishali, Bihar · Haldia, West Bengal"
};

export const projects = [
  {
    id: "daylist",
    title: "Daylist",
    subtitle: "Task & productivity manager",
    description: "A personal planner that makes everyday task organization simple, with priorities, deadlines, notes, search and completion tracking.",
    highlights: [
      "Create, update and complete tasks",
      "Search, filter and sort by priority or due date",
      "Persistent browser storage and task statistics"
    ],
    category: "Web apps",
    technologies: [
      "React",
      "JavaScript",
      "CSS",
      "localStorage"
    ],
    url: github + "/React-Projects/tree/main/task-manager",
    demo: "./demos/daylist/"
  },
  {
    id: "skylens",
    title: "Skylens",
    subtitle: "Weather dashboard",
    description: "A city-based weather dashboard that connects to Open-Meteo, displaying current conditions and an accessible five-day forecast.",
    highlights: [
      "City search and geocoding",
      "Current weather, humidity and wind",
      "Five-day forecast, unit switching and error states"
    ],
    category: "Web apps",
    technologies: [
      "React",
      "REST API",
      "CSS"
    ],
    url: github + "/React-Projects/tree/main/weather-app",
    demo: "./demos/skylens/"
  },
  {
    id: "dsa",
    title: "Data Structures & Algorithms",
    subtitle: "Programming & problem solving",
    description: "Topic-wise Java and C implementations and coding exercises, covering arrays, sorting, searching, linked lists, hashing and recursion.",
    highlights: [
      "Java and C topic-wise practice",
      "Search, sort and core data structures",
      "Organized exercises for interview preparation"
    ],
    category: "Foundations",
    technologies: [
      "Java",
      "C",
      "DSA"
    ],
    url: github + "/DSA"
  },
  {
    id: "webdev",
    title: "Web Development",
    subtitle: "Frontend learning repository",
    description: "A collection of HTML, CSS and JavaScript exercises, responsive layouts and browser-based mini-projects.",
    highlights: [
      "HTML structure and semantic markup",
      "Responsive CSS layouts",
      "JavaScript and DOM practice"
    ],
    category: "Foundations",
    technologies: [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    url: github + "/WEB-DEV"
  }
];

export const filters = [
  "All projects",
  "Web apps",
  "Foundations"
];

export const filterProjects = (filter) =>
  filter === "All projects"
    ? projects
    : projects.filter((project) => project.category === filter);

export const skills = [
  {
    title: "Programming languages",
    icon: "code",
    items: [
      "Java",
      "Python",
      "C",
      "JavaScript"
    ]
  },
  {
    title: "Web development",
    icon: "web",
    items: [
      "React.js",
      "HTML5",
      "CSS3",
      "REST APIs"
    ]
  },
  {
    title: "Computer science",
    icon: "layers",
    items: [
      "DSA",
      "OOP",
      "DBMS",
      "SQL"
    ]
  },
  {
    title: "AI & machine learning",
    icon: "brain",
    items: [
      "ML fundamentals",
      "Generative AI",
      "LLMs",
      "AI Vector Search"
    ]
  },
  {
    title: "Developer tools",
    icon: "terminal",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Vite"
    ]
  },
  {
    title: "Additional exposure",
    icon: "database",
    items: [
      "Node.js",
      "Express.js",
      "MySQL",
      "Data preprocessing"
    ]
  }
];

export const education = [
  {
    period: "2024 — 2028",
    level: "Bachelor of Technology",
    institution: "Haldia Institute of Technology",
    detail: "Computer Science & Engineering (AI & ML)",
    location: "Haldia, West Bengal",
    metric: "8.8 / 10",
    metricLabel: "CGPA"
  },
  {
    period: "2023",
    level: "Intermediate",
    institution: "Raj Narayan College",
    detail: "Bihar School Examination Board (BSEB)",
    location: "Hajipur, Vaishali, Bihar",
    metric: "78.6%",
    metricLabel: "Score"
  },
  {
    period: "2021",
    level: "Matriculation",
    institution: "Shri Laxmi Narayan Saraswati Vidya Mandir",
    detail: "Central Board of Secondary Education (CBSE)",
    location: "Bhagwanpur, Vaishali, Bihar",
    metric: "91.8%",
    metricLabel: "Score"
  }
];

export const certifications = [
  {
    id: "gen-ai",
    title: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
    issued: "13 October 2025",
    topics: [
      "Generative AI",
      "LLMs",
      "Prompt engineering",
      "OCI"
    ],
    tier: "Professional",
    color: "violet"
  },
  {
    id: "vector",
    title: "Oracle AI Vector Search Certified Professional",
    issued: "13 October 2025",
    topics: [
      "Vector embeddings",
      "Similarity search",
      "SQL",
      "AI"
    ],
    tier: "Professional",
    color: "cyan"
  },
  {
    id: "foundation",
    title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
    issued: "5 October 2025",
    validity: "Valid until 5 October 2027",
    topics: [
      "AI fundamentals",
      "Machine learning",
      "OCI AI services"
    ],
    tier: "Associate",
    color: "blue"
  }
];
