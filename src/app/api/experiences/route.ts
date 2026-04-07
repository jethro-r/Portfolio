import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { z } from 'zod';

const experienceSchema = z.object({
  title: z.string().min(1),
  company: z.string().min(1),
  period: z.string().min(1),
  description: z.string().min(1),
  type: z.enum(['work', 'volunteer', 'hobby']),
  display_order: z.number().int().min(0).optional(),
  technologies: z.array(z.string()).optional(),
  responsibilities: z.array(z.string()).optional(),
});

// GET all experiences (public)
export async function GET() {
  try {
    const db = getDatabase();
    const experiences = db
      .prepare(`
        SELECT id, title, company, period, description, type, display_order
        FROM experiences
        ORDER BY type DESC, display_order ASC
      `)
      .all() as Array<{
        id: number;
        title: string;
        company: string;
        period: string;
        description: string;
        type: 'work' | 'volunteer' | 'hobby';
        display_order: number;
      }>;

    // Get technologies and responsibilities for each experience
    const result = experiences.map((exp) => {
      const technologies = db
        .prepare('SELECT technology FROM experience_technologies WHERE experience_id = ?')
        .all(exp.id)
        .map((row: any) => row.technology);

      const responsibilities = db
        .prepare('SELECT responsibility FROM experience_responsibilities WHERE experience_id = ? ORDER BY display_order ASC')
        .all(exp.id)
        .map((row: any) => row.responsibility);

      return {
        ...exp,
        technologies,
        responsibilities,
      };
    });

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error('GET experiences error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST create experience (admin only)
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
    const data = experienceSchema.parse(body);

    const db = getDatabase();
    const displayOrder = data.display_order ?? 0;

    const result = db
      .prepare(`
        INSERT INTO experiences (title, company, period, description, type, display_order)
        VALUES (?, ?, ?, ?, ?, ?)
      `)
      .run(data.title, data.company, data.period, data.description, data.type, displayOrder);

    const experienceId = result.lastInsertRowid as number;

    // Insert technologies
    if (data.technologies && data.technologies.length > 0) {
      const techStmt = db.prepare('INSERT INTO experience_technologies (experience_id, technology) VALUES (?, ?)');
      for (const tech of data.technologies) {
        techStmt.run(experienceId, tech);
      }
    }

    // Insert responsibilities
    if (data.responsibilities && data.responsibilities.length > 0) {
      const respStmt = db.prepare('INSERT INTO experience_responsibilities (experience_id, responsibility, display_order) VALUES (?, ?, ?)');
      data.responsibilities.forEach((resp, index) => {
        respStmt.run(experienceId, resp, index);
      });
    }

    return NextResponse.json({
      success: true,
      data: {
        id: experienceId,
        title: data.title,
        company: data.company,
        period: data.period,
        description: data.description,
        type: data.type,
        displayOrder: displayOrder,
        technologies: data.technologies ?? [],
        responsibilities: data.responsibilities ?? [],
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: 'Invalid input', details: error.issues },
        { status: 400 }
      );
    }

    console.error('POST experiences error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
