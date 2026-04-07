import { Hero, About, Skills, Experience, Projects, Contact } from "@/components/sections";
import { getDatabase } from "@/lib/db";
import type { PersonalInfo, Experience as ExperienceType, Project, SkillCategory, Education, Recommendation } from "@/types";

// Force dynamic rendering - fetch data on each request
export const dynamic = 'force-dynamic';

export default async function Home() {
  const db = getDatabase();

  // Personal info
  const row = db.prepare("SELECT * FROM personal_info WHERE id = 1").get() as any;
  const personal: PersonalInfo = row
    ? {
        name: row.name,
        title: row.title,
        email: row.email,
        phone: row.phone,
        github: row.github,
        location: row.location,
        bio: row.bio,
        shortBio: row.short_bio,
      }
    : {
        name: "Jethro Read",
        title: "Full-Stack Developer",
        email: "readjethro@gmail.com",
        phone: "(+64) 225731747",
        github: "https://github.com/jethro-r/",
        location: "New Zealand",
        bio: `Enthusiastic and adaptable developer with professional experience in ERP and e-commerce solutions, backed by a qualification in Software Development. Known for picking up new technologies quickly, working well with others, and delivering practical results.\n\nMy time at Weka Online and Porirua City Council gave me the chance to contribute to real projects, grow my skills, and be recognised for making a positive impact in team environments.\n\nI'm passionate about building solutions that make a difference, whether it's crafting seamless e-commerce experiences, developing cross-platform mobile applications, or integrating complex systems through APIs.`,
        shortBio: "Enthusiastic and adaptable developer with professional experience in ERP and e-commerce solutions. Known for picking up new technologies quickly and delivering practical results.",
      };

  // Education
  const educationRows = db
    .prepare("SELECT * FROM education ORDER BY display_order ASC")
    .all() as any[];
  const education: Education[] = educationRows.map((e) => ({
    id: e.id,
    degree: e.degree,
    institution: e.institution,
    period: e.period,
    description: e.description ?? null,
    displayOrder: e.display_order,
  }));

  // Featured recommendation
  const recRow = db
    .prepare("SELECT * FROM recommendations WHERE featured = 1 ORDER BY display_order ASC LIMIT 1")
    .get() as any;
  const recommendation: Recommendation | null = recRow
    ? {
        id: recRow.id,
        authorName: recRow.author_name,
        authorTitle: recRow.author_title,
        authorCompany: recRow.author_company,
        quote: recRow.quote,
        featured: recRow.featured === 1,
        displayOrder: recRow.display_order,
      }
    : null;

  // Skills
  const catRows = db
    .prepare("SELECT id, name FROM skill_categories ORDER BY display_order ASC")
    .all() as any[];
  const skills: SkillCategory[] = catRows.map((cat) => {
    const catSkills = db
      .prepare("SELECT name FROM skills WHERE category_id = ? ORDER BY display_order ASC")
      .all(cat.id)
      .map((s: any) => s.name);
    return { name: cat.name, skills: catSkills };
  });

  // Experiences
  const expRows = db
    .prepare(`
      SELECT e.*, GROUP_CONCAT(et.technology, ', ') as technologies
      FROM experiences e
      LEFT JOIN experience_technologies et ON e.id = et.experience_id
      GROUP BY e.id
      ORDER BY e.type DESC, e.display_order ASC
    `)
    .all() as any[];
  const experiences: ExperienceType[] = expRows.map((e) => {
    const respRows = db
      .prepare("SELECT responsibility FROM experience_responsibilities WHERE experience_id = ? ORDER BY id ASC")
      .all(e.id) as any[];
    return {
      id: e.id,
      title: e.title,
      company: e.company,
      period: e.period,
      description: e.description,
      technologies: e.technologies ? e.technologies.split(", ") : [],
      responsibilities: respRows.map((r) => r.responsibility),
      type: e.type as "work" | "volunteer" | "hobby",
    };
  });

  // Projects
  const projRows = db
    .prepare(`
      SELECT p.*, GROUP_CONCAT(pt.technology, ', ') as technologies
      FROM projects p
      LEFT JOIN project_technologies pt ON p.id = pt.project_id
      GROUP BY p.id
      ORDER BY p.display_order ASC
    `)
    .all() as any[];
  const projects: Project[] = projRows.map((p) => ({
    id: p.id,
    title: p.title,
    description: p.description,
    technologies: p.technologies ? p.technologies.split(", ") : [],
    githubUrl: p.github_url,
    liveUrl: p.live_url ?? undefined,
    imageUrl: p.image_url ?? undefined,
    featured: p.featured === 1,
  }));

  return (
    <>
      <Hero personal={personal} />
      <About personal={personal} education={education} recommendation={recommendation} />
      <Skills skills={skills} />
      <Experience experiences={experiences} />
      <Projects projects={projects} />
      <Contact personal={personal} />
    </>
  );
}
