import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { z } from 'zod';

const responsibilitySchema = z.object({
  responsibility: z.string().min(1),
  display_order: z.number().int().min(0).optional(),
});

// GET responsibilities for experience
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const db = getDatabase();
    const responsibilities = db
      .prepare('SELECT responsibility, display_order FROM experience_responsibilities WHERE experience_id = ? ORDER BY display_order ASC')
      .all(id);

    return NextResponse.json({
      success: true,
      data: responsibilities,
    });
  } catch (error) {
    console.error('GET experience responsibilities error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST add responsibility to experience (admin only)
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
    const data = responsibilitySchema.parse(body);

    const db = getDatabase();
    const result = db
      .prepare('INSERT INTO experience_responsibilities (experience_id, responsibility, display_order) VALUES (?, ?, ?)')
      .run(id, data.responsibility, data.display_order ?? 0);

    return NextResponse.json({
      success: true,
      data: {
        id: result.lastInsertRowid,
        responsibility: data.responsibility,
        displayOrder: data.display_order ?? 0,
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: 'Invalid input', details: error.issues },
        { status: 400 }
      );
    }

    console.error('POST experience responsibility error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// PUT update responsibility (admin only)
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
    const data = responsibilitySchema.parse(body);

    const db = getDatabase();
    const result = db
      .prepare('UPDATE experience_responsibilities SET responsibility = ?, display_order = ? WHERE id = ?')
      .run(data.responsibility, data.display_order ?? 0, id);

    if (result.changes === 0) {
      return NextResponse.json(
        { success: false, error: 'Responsibility not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        id: parseInt(id),
        responsibility: data.responsibility,
        displayOrder: data.display_order ?? 0,
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: 'Invalid input', details: error.issues },
        { status: 400 }
      );
    }

    console.error('PUT experience responsibility error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// DELETE responsibility (admin only)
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
    const result = db.prepare('DELETE FROM experience_responsibilities WHERE id = ?').run(id);

    if (result.changes === 0) {
      return NextResponse.json(
        { success: false, error: 'Responsibility not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error('DELETE experience responsibility error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
