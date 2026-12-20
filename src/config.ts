
export const siteConfig = {
  name: "KR Zubair Khan",

  title: "Technical Lead | Backend Engineer",

  description:
    "Ruby on Rails Backend Engineer with 3+ years of experience building fintech and digital lending applications.",

  accentColor: "#2563eb",

  social: {
    email: "krzubairkhan9825@gmail.com",
    linkedin: "https://www.linkedin.com/in/kr-zubair-khan-742614204/",
    twitter: "",
    github: "https://github.com/krzubair",
  },

  aboutMe:
    "Ruby on Rails Backend Engineer with 3+ years of professional experience developing and maintaining backend services for financial technology and micro-lending applications. Experienced in REST API development, loan lifecycle workflows, database operations, asynchronous processing, and production issue resolution. Currently working as a Technical Lead, focusing on technical decisions, code quality, application reliability, and production support.",

  skills: [
    "Ruby",
    "Ruby on Rails",
    "Java",
    "JavaScript",
    "SQL",
    "REST APIs",
    "Active Record",
    "PostgreSQL",
    "MySQL",
    "MongoDB",
    "RabbitMQ",
    "Sidekiq",
    "Redis",
    "RSpec",
    "RuboCop",
    "Docker",
    "Git",
    "GitHub",
    "Postman",
    "JIRA",
  ],

projects: [
  {
    name: "Distributed Loan Processing Platform",
    description:
      "Designed and developed a backend platform for asynchronous loan processing using Ruby on Rails. Implemented loan lifecycle workflows and REST APIs, a transactional outbox pattern, and idempotent message consumers to improve event-delivery reliability. Added retry mechanisms, dead-letter queues, concurrency-safe database operations, and automated reconciliation jobs to maintain data integrity.",
    skills: [
      "Ruby on Rails",
      "PostgreSQL",
      "RabbitMQ",
      "Sidekiq",
      "Redis",
      "Docker",
    ],
  },
],


  experience: [
    {
      company: "Yabx(Comviva)",
      title: "Technical Lead",
      dateRange: "July 2026 - Present",
      bullets: [
        "Make technical implementation decisions for Ruby on Rails services supporting micro-lending applications.",
        "Develop and maintain backend functionality, REST APIs, business logic, and database operations.",
        "Review code to support quality, maintainability, and consistency with engineering practices.",
        "Investigate and resolve production issues involving loan workflows, data processing, and customer-impacting behavior.",
        "Work on asynchronous processing and RabbitMQ-based workflows, focusing on throughput and processing latency.",
        "Build automation and reconciliation scripts to address operational issues and improve data consistency.",
      ],
    },
    {
      company: "Yabx(Comviva)",
      title: "Senior Software Engineer",
      dateRange: "December 2024 - June 2026",
      bullets: [
        "Implemented and maintained Ruby on Rails features and REST APIs for micro-lending applications.",
        "Optimized background jobs and database operations to improve application performance and reliability.",
        "Developed scripts to resolve customer issues and automate operational tasks.",
        "Contributed to debugging, testing, code reviews, and production support.",
      ],
    },
    {
      company: "Yabx(Comviva)",
      title: "Software Engineer",
      dateRange: "August 2023 - December 2024",
      bullets: [
        "Developed and maintained application features and RESTful APIs using Ruby on Rails.",
        "Contributed to API optimization, background job processing, and database operations.",
        "Implemented Google Authentication using OAuth 2.0.",
        "Participated in bug fixing, feature development, and code quality improvements.",
        "Created scripts to resolve customer issues, including loan recreation and operational support tasks.",
      ],
    },
    {
      company: "Comviva",
      title: "Product Development Intern",
      dateRange: "February 2023 - August 2023",
      bullets: [
        "Wrote RSpec tests and fixed RuboCop issues, improving code quality and maintainability.",
        "Trained in full-stack Rails development, building functional modules with clean backend logic.",
      ],
    },
  ],

  education: [
    {
      school: "National Institute of Technology, Raipur",
      degree: "Master of Computer Applications",
      dateRange: "2020 - 2023",
      achievements: ["CGPA: 8.2"],
    },
    {
      school: "Aligarh Muslim University, Aligarh",
      degree: "B.Sc. (Hons.) Computer Application",
      dateRange: "2017 - 2020",
      achievements: ["CGPA: 7.07"],
    },
  ],
};
