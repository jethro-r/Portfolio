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
});

// GET single project (public)
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const db = getDatabase();
    const project = db
      .prepare('SELECT * FROM projects WHERE id = ?')
      .get(id) as {
        id: number;
        title: string;
        description: string;
        github_url: string;
        live_url: string | null;
        image_url: string | null;
        featured: number;
        display_order: number;
      } | undefined;

    if (!project) {
      return NextResponse.json(
        { success: false, error: 'Project not found' },
        { status: 404 }
      );
    }

    const technologies = db
      .prepare('SELECT technology FROM project_technologies WHERE project_id = ?')
      .all(project.id)
      .map((row: any) => row.technology);

    return NextResponse.json({
      success: true,
      data: {
        ...project,
        githubUrl: project.github_url,
        liveUrl: project.live_url,
        imageUrl: project.image_url,
        featured: project.featured === 1,
        displayOrder: project.display_order,
        technologies,
      },
    });
  } catch (error) {
    console.error('GET project error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// PUT update project (admin only)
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
    const data = projectSchema.parse(body);

    const db = getDatabase();
    const result = db
      .prepare(`
        UPDATE projects
        SET title = ?, description = ?, github_url = ?, live_url = ?, image_url = ?, featured = ?, display_order = ?, updated_at = datetime('now')
        WHERE id = ?
      `)
      .run(
        data.title,
        data.description,
        data.githubUrl,
        data.liveUrl ?? null,
        data.imageUrl ?? null,
        data.featured ? 1 : 0,
        data.display_order ?? 0,
        id
      );

    if (result.changes === 0) {
      return NextResponse.json(
        { success: false, error: 'Project not found' },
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

    console.error('PUT project error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// DELETE project (admin only)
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
    const result = db.prepare('DELETE FROM projects WHERE id = ?').run(id);

    if (result.changes === 0) {
      return NextResponse.json(
        { success: false, error: 'Project not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: { id: parseInt(id) },
    });
  } catch (error) {
    console.error('DELETE project error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
