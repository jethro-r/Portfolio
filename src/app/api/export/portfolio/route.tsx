import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db';
import { renderToBuffer } from '@react-pdf/renderer';
import { PortfolioTemplate } from '@/lib/pdf/templates/PortfolioTemplate';

export async function GET(request: NextRequest) {
  try {
    const db = getDatabase();

    // Fetch all data for portfolio
    const personal = db.prepare('SELECT * FROM personal_info WHERE id = 1').get() as any;
    const experiences = db
      .prepare(`
        SELECT e.*, GROUP_CONCAT(et.technology, ', ') as technologies
        FROM experiences e
        LEFT JOIN experience_technologies et ON e.id = et.experience_id
        GROUP BY e.id
        ORDER BY e.display_order ASC
      `)
      .all() as any[];

    const experiencesWithDetails = experiences.map((exp) => {
      const responsibilities = db
        .prepare('SELECT responsibility FROM experience_responsibilities WHERE experience_id = ? ORDER BY display_order ASC')
        .all(exp.id)
        .map((row: any) => row.responsibility);

      return {
        ...exp,
        technologies: exp.technologies ? exp.technologies.split(', ') : [],
        responsibilities,
      };
    });

    const projects = db
      .prepare(`
        SELECT p.*, GROUP_CONCAT(pt.technology, ', ') as technologies
        FROM projects p
        LEFT JOIN project_technologies pt ON p.id = pt.project_id
        GROUP BY p.id
        ORDER BY p.display_order ASC
      `)
      .all() as any[];

    const projectsWithTech = projects.map((proj) => ({
      ...proj,
      technologies: proj.technologies ? proj.technologies.split(', ') : [],
      githubUrl: proj.github_url,
      liveUrl: proj.live_url,
    }));

    const education = db.prepare('SELECT * FROM education ORDER BY display_order ASC').all() as any[];

    const skillCategories = db
      .prepare('SELECT id, name FROM skill_categories ORDER BY display_order ASC')
      .all() as any[];

    const skillsByCategory = skillCategories.map((cat) => {
      const catSkills = db
        .prepare('SELECT name FROM skills WHERE category_id = ? ORDER BY display_order ASC')
        .all(cat.id)
        .map((row: any) => row.name);

      return {
        name: cat.name,
        skills: catSkills,
      };
    });

    // Prepare portfolio data
    const portfolioData = {
      personal: {
        name: personal.name,
        title: personal.title,
        email: personal.email,
        phone: personal.phone,
        location: personal.location,
        github: personal.github,
        bio: personal.bio,
      },
      experiences: experiencesWithDetails,
      projects: projectsWithTech,
      education,
      skills: skillsByCategory,
    };

    // Generate PDF
    const pdfDoc = <PortfolioTemplate data={portfolioData} />;
    const pdfBytes = await renderToBuffer(pdfDoc);

    // Return PDF
    return new NextResponse(new Uint8Array(pdfBytes), {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="jethro-read-portfolio.pdf"',
      },
    });
  } catch (error) {
    console.error('Portfolio generation error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to generate portfolio PDF' },
      { status: 500 }
    );
  }
}
