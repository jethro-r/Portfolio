import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: 1,
    title: "Portfolix",
    description:
      "University team project utilizing the MERN stack for portfolio storage with dynamic website deployment. A comprehensive platform for storing and showcasing developer portfolios.",
    technologies: ["MongoDB", "Express", "React", "Node.js"],
    githubUrl: "https://github.com/jethro-r/Portfolix",
  },
  {
    id: 2,
    title: "EduArchive",
    description:
      "Group university project featuring MERN stack architecture and user authentication functionality. An educational resource archive with secure user management.",
    technologies: ["MongoDB", "Express", "React", "Node.js", "Authentication"],
    githubUrl: "https://github.com/jethro-r/EduArchive",
  },
  {
    id: 3,
    title: "Portfolio Sanity",
    description:
      "Animated portfolio website utilizing React, Next.js, Tailwind CSS, Framer Motion, and Sanity CMS. Features smooth animations and dynamic content management.",
    technologies: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Framer Motion",
      "Sanity CMS",
    ],
    githubUrl: "https://github.com/jethro-r/portfolio-sanity",
  },
];
