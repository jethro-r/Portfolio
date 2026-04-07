import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { z } from 'zod';

const projectSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  githubUrl: z.string().url(),
  liveUrl: z.string().url().optional(),
  imageUrl: z.string().url().optional(),
  featured: z.boolean().optional(),
  display_order: z.number().int().min(0).optional(),
  technologies: z.array(z.string()).optional(),
});

// GET all projects (public)
export async function GET() {
  try {
    const db = getDatabase();
    const projects = db
      .prepare(`
        SELECT id, title, description, github_url, live_url, image_url, featured, display_order
        FROM projects
        ORDER BY featured DESC, display_order ASC
      `)
      .all() as Array<{
        id: number;
        title: string;
        description: string;
        github_url: string;
        live_url: string | null;
        image_url: string | null;
        featured: number;
        display_order: number;
      }>;

    // Get technologies for each project
    const result = projects.map((proj) => {
      const technologies = db
        .prepare('SELECT technology FROM project_technologies WHERE project_id = ?')
        .all(proj.id)
        .map((row: any) => row.technology);

      return {
        ...proj,
        githubUrl: proj.github_url,
        liveUrl: proj.live_url,
        imageUrl: proj.image_url,
        featured: proj.featured === 1,
        displayOrder: proj.display_order,
        technologies,
      };
    });

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error('GET projects error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST create project (admin only)
export async function POST(request: NextRequest) {
  try {
    const session = await getSession();

    if (!session) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const data = projectSchema.parse(body);

    const db = getDatabase();
    const displayOrder = data.display_order ?? 0;

    const result = db
      .prepare(`
        INSERT INTO projects (title, description, github_url, live_url, image_url, featured, display_order)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `)
      .run(
        data.title,
        data.description,
        data.githubUrl,
        data.liveUrl ?? null,
        data.imageUrl ?? null,
        data.featured ? 1 : 0,
        displayOrder
      );

    const projectId = result.lastInsertRowid as number;

    // Insert technologies
    if (data.technologies && data.technologies.length > 0) {
      const techStmt = db.prepare('INSERT INTO project_technologies (project_id, technology) VALUES (?, ?)');
      for (const tech of data.technologies) {
        techStmt.run(projectId, tech);
      }
    }

    return NextResponse.json({
      success: true,
      data: {
        id: projectId,
        title: data.title,
        description: data.description,
        githubUrl: data.githubUrl,
        liveUrl: data.liveUrl,
        imageUrl: data.imageUrl,
        featured: data.featured ?? false,
        displayOrder: displayOrder,
        technologies: data.technologies ?? [],
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: 'Invalid input', details: error.issues },
        { status: 400 }
      );
    }

    console.error('POST projects error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
