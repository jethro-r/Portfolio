import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { z } from 'zod';

const techSchema = z.object({
  technology: z.string().min(1),
});

// GET technologies for project
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const db = getDatabase();
    const technologies = db
      .prepare('SELECT technology FROM project_technologies WHERE project_id = ?')
      .all(id)
      .map((row: any) => row.technology);

    return NextResponse.json({
      success: true,
      data: technologies,
    });
  } catch (error) {
    console.error('GET project technologies error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST add technology to project (admin only)
export async function POST(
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
    const { technology } = techSchema.parse(body);

    const db = getDatabase();
    db.prepare('INSERT INTO project_technologies (project_id, technology) VALUES (?, ?)')
      .run(id, technology);

    return NextResponse.json({
      success: true,
      data: { technology },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: 'Invalid input', details: error.issues },
        { status: 400 }
      );
    }

    console.error('POST project technology error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// DELETE technology from project (admin only)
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
    const { searchParams } = new URL(request.url);
    const technology = searchParams.get('technology');

    if (!technology) {
      return NextResponse.json(
        { success: false, error: 'Technology query parameter required' },
        { status: 400 }
      );
    }

    const db = getDatabase();
    db.prepare('DELETE FROM project_technologies WHERE project_id = ? AND technology = ?')
      .run(id, technology);

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error('DELETE project technology error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
