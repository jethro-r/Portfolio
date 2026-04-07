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
});

// GET single experience (public)
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const db = getDatabase();
    const experience = db
      .prepare('SELECT * FROM experiences WHERE id = ?')
      .get(id) as {
        id: number;
        title: string;
        company: string;
        period: string;
        description: string;
        type: 'work' | 'volunteer' | 'hobby';
        display_order: number;
      } | undefined;

    if (!experience) {
      return NextResponse.json(
        { success: false, error: 'Experience not found' },
        { status: 404 }
      );
    }

    const technologies = db
      .prepare('SELECT technology FROM experience_technologies WHERE experience_id = ?')
      .all(experience.id)
      .map((row: any) => row.technology);

    const responsibilities = db
      .prepare('SELECT responsibility FROM experience_responsibilities WHERE experience_id = ? ORDER BY display_order ASC')
      .all(experience.id)
      .map((row: any) => row.responsibility);

    return NextResponse.json({
      success: true,
      data: {
        ...experience,
        technologies,
        responsibilities,
      },
    });
  } catch (error) {
    console.error('GET experience error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// PUT update experience (admin only)
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();

    if (!session) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { id } = await params;
    const body = await request.json();
    const data = experienceSchema.parse(body);

    const db = getDatabase();
    const result = db
      .prepare(`
        UPDATE experiences
        SET title = ?, company = ?, period = ?, description = ?, type = ?, display_order = ?, updated_at = datetime('now')
        WHERE id = ?
      `)
      .run(data.title, data.company, data.period, data.description, data.type, data.display_order ?? 0, id);

    if (result.changes === 0) {
      return NextResponse.json(
        { success: false, error: 'Experience not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        id: parseInt(id),
        ...data,
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: 'Invalid input', details: error.issues },
        { status: 400 }
      );
    }

    console.error('PUT experience error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// DELETE experience (admin only)
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSession();

    if (!session) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { id } = await params;
    const db = getDatabase();
    const result = db.prepare('DELETE FROM experiences WHERE id = ?').run(id);

    if (result.changes === 0) {
      return NextResponse.json(
        { success: false, error: 'Experience not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: { id: parseInt(id) },
    });
  } catch (error) {
    console.error('DELETE experience error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
