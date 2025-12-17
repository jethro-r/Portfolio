import { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    id: 1,
    title: "Junior Developer",
    company: "Weka Online",
    period: "2024 - Present",
    description:
      "Building and maintaining e-commerce websites tailored to client needs, integrating ERP systems, and developing cross-platform mobile applications.",
    technologies: [
      "PHP",
      "WordPress",
      "WooCommerce",
      "React Native",
      "JavaScript",
      "MySQL",
      "Docker",
      "Git",
    ],
    responsibilities: [
      "Build and maintain e-commerce websites tailored to client needs using WordPress/WooCommerce",
      "Development and support of PHP, MySQL, React Native, JavaScript, HTML, and CSS applications",
      "Integrate ERP systems with e-commerce platforms via APIs and middleware solutions",
      "Develop mobile applications to provide cross-platform access to e-commerce websites",
      "Experience using DevOps tools such as Git, Docker, local and cloud hosting",
      "Managing client projects from initiation to completion with effective communication",
    ],
    type: "work",
  },
  {
    id: 2,
    title: "IT Consultant",
    company: "Kitched",
    period: "2024",
    description:
      "Scoped backend requirements and contributed to UI/UX redesign to improve customer experience.",
    technologies: ["UI/UX", "Project Management", "Backend Architecture"],
    responsibilities: [
      "Scoped backend requirements and contributed to UI/UX redesign to improve customer experience",
      "Introduced project management protocols to streamline communication and task tracking",
    ],
    type: "work",
  },
  {
    id: 3,
    title: "IT Volunteer Internship",
    company: "Porirua City Council",
    period: "2023",
    description:
      "Documented SME requirements for enterprise solutions and applied ETL techniques for database management.",
    technologies: ["ETL", "Database Management", "Enterprise Solutions"],
    responsibilities: [
      "Documented SME requirements for enterprise solutions",
      "Applied ETL techniques to populate templates",
      "Managed database connections using GUI-based systems",
      "Testing ETL processes by performing workflows",
    ],
    type: "volunteer",
  },
  {
    id: 4,
    title: "Site Co-administrator",
    company: "Songbase",
    period: "Current",
    description:
      "Administering and maintaining the site, developing features, and facilitating communication between administrators and users.",
    technologies: ["Web Development", "Site Administration", "Community Management"],
    responsibilities: [
      "Administer and maintain the site, overseeing day-to-day operations",
      "Develop features, fix bugs, and contribute to the site's underlying development principles",
      "Propose improvements and brainstorm usability solutions that align with site guidelines",
      "Facilitate communication between administrators and users to ensure accurate and engaging content",
    ],
    type: "hobby",
  },
];
