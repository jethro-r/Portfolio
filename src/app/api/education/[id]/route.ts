import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { z } from 'zod';

const educationSchema = z.object({
  degree: z.string().min(1),
  institution: z.string().min(1),
  period: z.string().min(1),
  description: z.string().optional(),
  display_order: z.number().int().min(0).optional(),
});

// GET single education (public)
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const db = getDatabase();
    const education = db
      .prepare('SELECT * FROM education WHERE id = ?')
      .get(id) as { id: number; degree: string; institution: string; period: string; description: string | null; display_order: number } | undefined;

    if (!education) {
      return NextResponse.json(
        { success: false, error: 'Education not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: education,
    });
  } catch (error) {
    console.error('GET education error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// PUT update education (admin only)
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
    const data = educationSchema.parse(body);

    const db = getDatabase();
    const result = db
      .prepare(`
        UPDATE education
        SET degree = ?, institution = ?, period = ?, description = ?, display_order = ?
        WHERE id = ?
      `)
      .run(data.degree, data.institution, data.period, data.description ?? null, data.display_order ?? 0, id);

    if (result.changes === 0) {
      return NextResponse.json(
        { success: false, error: 'Education not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: { id: parseInt(id), ...data },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: 'Invalid input', details: error.issues },
        { status: 400 }
      );
    }

    console.error('PUT education error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// DELETE education (admin only)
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
    const result = db.prepare('DELETE FROM education WHERE id = ?').run(id);

    if (result.changes === 0) {
      return NextResponse.json(
        { success: false, error: 'Education not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: { id: parseInt(id) },
    });
  } catch (error) {
    console.error('DELETE education error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
