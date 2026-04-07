import { getDatabase } from '../db/index.js';
import { hashPassword } from '../auth/password.js';

// Personal info from static data
const personalInfo = {
  name: 'Jethro Read',
  title: 'Full-Stack Developer',
  email: 'readjethro@gmail.com',
  phone: '(+64) 225731747',
  github: 'https://github.com/jethro-r/',
  location: 'New Zealand',
  bio: `Enthusiastic and adaptable developer with professional experience in ERP and e-commerce solutions, backed by a qualification in Software Development. Known for picking up new technologies quickly, working well with others, and delivering practical results.

My time at Weka Online and Porirua City Council gave me the chance to contribute to real projects, grow my skills, and be recognised for making a positive impact in team environments.

I'm passionate about building solutions that make a difference, whether it's crafting seamless e-commerce experiences, developing cross-platform mobile applications, or integrating complex systems through APIs.`,
  shortBio:
    'Enthusiastic and adaptable developer with professional experience in ERP and e-commerce solutions. Known for picking up new technologies quickly and delivering practical results.',
};

// Skill categories from static data
const skillCategories = [
  {
    name: 'Languages',
    skills: ['PHP', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Ruby'],
  },
  {
    name: 'Frameworks & Libraries',
    skills: ['React', 'React Native', 'Next.js', 'Ruby on Rails'],
  },
  {
    name: 'Databases',
    skills: ['MySQL', 'PostgreSQL', 'MongoDB'],
  },
  {
    name: 'Tools & Platforms',
    skills: ['Git', 'Docker', 'WordPress', 'WooCommerce'],
  },
];

// Experiences from static data
const experiences = [
  {
    title: 'Junior Developer',
    company: 'Weka Online',
    period: '2024 - Present',
    description:
      'Building and maintaining e-commerce websites tailored to client needs, integrating ERP systems, and developing cross-platform mobile applications.',
    technologies: [
      'PHP',
      'WordPress',
      'WooCommerce',
      'React Native',
      'JavaScript',
      'MySQL',
      'Docker',
      'Git',
    ],
    responsibilities: [
      'Build and maintain e-commerce websites tailored to client needs using WordPress/WooCommerce',
      'Development and support of PHP, MySQL, React Native, JavaScript, HTML, and CSS applications',
      'Integrate ERP systems with e-commerce platforms via APIs and middleware solutions',
      'Develop mobile applications to provide cross-platform access to e-commerce websites',
      'Experience using DevOps tools such as Git, Docker, local and cloud hosting',
      'Managing client projects from initiation to completion with effective communication',
    ],
    type: 'work',
  },
  {
    title: 'IT Consultant',
    company: 'Kitched',
    period: '2024',
    description:
      'Scoped backend requirements and contributed to UI/UX redesign to improve customer experience.',
    technologies: ['UI/UX', 'Project Management', 'Backend Architecture'],
    responsibilities: [
      'Scoped backend requirements and contributed to UI/UX redesign to improve customer experience',
      'Introduced project management protocols to streamline communication and task tracking',
    ],
    type: 'work',
  },
  {
    title: 'IT Volunteer Internship',
    company: 'Porirua City Council',
    period: '2023',
    description:
      'Documented SME requirements for enterprise solutions and applied ETL techniques for database management.',
    technologies: ['ETL', 'Database Management', 'Enterprise Solutions'],
    responsibilities: [
      'Documented SME requirements for enterprise solutions',
      'Applied ETL techniques to populate templates',
      'Managed database connections using GUI-based systems',
      'Testing ETL processes by performing workflows',
    ],
    type: 'volunteer',
  },
  {
    title: 'Site Co-administrator',
    company: 'Songbase',
    period: 'Current',
    description:
      'Administering and maintaining the site, developing features, and facilitating communication between administrators and users.',
    technologies: ['Web Development', 'Site Administration', 'Community Management'],
    responsibilities: [
      'Administer and maintain the site, overseeing day-to-day operations',
      'Develop features, fix bugs, and contribute to the site\'s underlying development principles',
      'Propose improvements and brainstorm usability solutions that align with site guidelines',
      'Facilitate communication between administrators and users to ensure accurate and engaging content',
    ],
    type: 'hobby',
  },
];

// Projects from static data
const projects = [
  {
    title: 'Portfolix',
    description:
      'University team project utilizing the MERN stack for portfolio storage with dynamic website deployment. A comprehensive platform for storing and showcasing developer portfolios.',
    technologies: ['MongoDB', 'Express', 'React', 'Node.js'],
    githubUrl: 'https://github.com/jethro-r/Portfolix',
    liveUrl: null,
    imageUrl: null,
    featured: false,
  },
  {
    title: 'EduArchive',
    description:
      'Group university project featuring MERN stack architecture and user authentication functionality. An educational resource archive with secure user management.',
    technologies: ['MongoDB', 'Express', 'React', 'Node.js', 'Authentication'],
    githubUrl: 'https://github.com/jethro-r/EduArchive',
    liveUrl: null,
    imageUrl: null,
    featured: false,
  },
  {
    title: 'Portfolio Sanity',
    description:
      'Animated portfolio website utilizing React, Next.js, Tailwind CSS, Framer Motion, and Sanity CMS. Features smooth animations and dynamic content management.',
    technologies: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Sanity CMS'],
    githubUrl: 'https://github.com/jethro-r/portfolio-sanity',
    liveUrl: null,
    imageUrl: null,
    featured: false,
  },
];

export async function seedDatabase() {
  const db = getDatabase();

  console.log('Seeding database...');

  // 1. Insert personal info
  db.prepare(`
    INSERT OR REPLACE INTO personal_info
    (id, name, title, email, phone, github, location, bio, short_bio)
    VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    personalInfo.name,
    personalInfo.title,
    personalInfo.email,
    personalInfo.phone,
    personalInfo.github,
    personalInfo.location,
    personalInfo.bio,
    personalInfo.shortBio
  );
  console.log('✓ Personal info seeded');

  // 2. Insert skill categories and skills
  for (const category of skillCategories) {
    const catResult = db
      .prepare('INSERT INTO skill_categories (name, display_order) VALUES (?, ?)')
      .run(category.name, skillCategories.indexOf(category));

    const categoryId = catResult.lastInsertRowid as number;

    for (const skill of category.skills) {
      db
        .prepare('INSERT INTO skills (category_id, name, display_order) VALUES (?, ?, ?)')
        .run(categoryId, skill, category.skills.indexOf(skill));
    }
  }
  console.log('✓ Skills seeded');

  // 3. Insert experiences with technologies and responsibilities
  for (const exp of experiences) {
    const expResult = db
      .prepare(`
        INSERT INTO experiences (title, company, period, description, type, display_order)
        VALUES (?, ?, ?, ?, ?, ?)
      `).run(exp.title, exp.company, exp.period, exp.description, exp.type, experiences.indexOf(exp));

    const expId = expResult.lastInsertRowid as number;

    for (const tech of exp.technologies) {
      db
        .prepare('INSERT INTO experience_technologies (experience_id, technology) VALUES (?, ?)')
        .run(expId, tech);
    }

    for (const resp of exp.responsibilities) {
      db
        .prepare('INSERT INTO experience_responsibilities (experience_id, responsibility, display_order) VALUES (?, ?, ?)')
        .run(expId, resp, exp.responsibilities.indexOf(resp));
    }
  }
  console.log('✓ Experiences seeded');

  // 4. Insert projects with technologies
  for (const project of projects) {
    const projResult = db
      .prepare(`
        INSERT INTO projects (title, description, github_url, live_url, image_url, featured, display_order)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `).run(
        project.title,
        project.description,
        project.githubUrl,
        project.liveUrl,
        project.imageUrl,
        project.featured ? 1 : 0,
        projects.indexOf(project)
      );

    const projId = projResult.lastInsertRowid as number;

    for (const tech of project.technologies) {
      db
        .prepare('INSERT INTO project_technologies (project_id, technology) VALUES (?, ?)')
        .run(projId, tech);
    }
  }
  console.log('✓ Projects seeded');

  // 5. Create default admin user (password: admin123)
  const defaultPassword = await hashPassword('admin123');
  db.prepare(`
    INSERT OR IGNORE INTO admin_users (username, password_hash)
    VALUES ('admin', ?)
  `).run(defaultPassword);
  console.log('✓ Default admin user created (username: admin, password: admin123)');

  console.log('\nDatabase seeded successfully!');
  console.log('\nIMPORTANT: Change the default admin password after first login!');
}

// CLI runner
if (require.main === module) {
  seedDatabase()
    .then(() => {
      process.exit(0);
    })
    .catch((error) => {
      console.error('Error seeding database:', error);
      process.exit(1);
    });
}
