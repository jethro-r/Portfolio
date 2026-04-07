import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { z } from 'zod';

const categorySchema = z.object({
  name: z.string().min(1),
  display_order: z.number().int().min(0).optional(),
});

// GET all categories (public)
export async function GET() {
  try {
    const db = getDatabase();
    const categories = db
      .prepare('SELECT * FROM skill_categories ORDER BY display_order ASC')
      .all();

    return NextResponse.json({
      success: true,
      data: categories,
    });
  } catch (error) {
    console.error('GET skill categories error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST create category (admin only)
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
    const data = categorySchema.parse(body);

    const db = getDatabase();
    const result = db
      .prepare('INSERT INTO skill_categories (name, display_order) VALUES (?, ?)')
      .run(data.name, data.display_order ?? 0);

    return NextResponse.json({
      success: true,
      data: {
        id: result.lastInsertRowid,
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

    console.error('POST skill categories error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// PUT update category (admin only)
export async function PUT(request: NextRequest) {
  try {
    const session = await getSession();

    if (!session) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const data = categorySchema.parse(body);

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'ID query parameter required' },
        { status: 400 }
      );
    }

    const db = getDatabase();
    const result = db
      .prepare('UPDATE skill_categories SET name = ?, display_order = ? WHERE id = ?')
      .run(data.name, data.display_order ?? 0, id);

    if (result.changes === 0) {
      return NextResponse.json(
        { success: false, error: 'Category not found' },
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

    console.error('PUT skill categories error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// DELETE category (admin only)
export async function DELETE(request: NextRequest) {
  try {
    const session = await getSession();

    if (!session) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'ID query parameter required' },
        { status: 400 }
      );
    }

    const db = getDatabase();
    db.prepare('DELETE FROM skill_categories WHERE id = ?').run(id);

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error('DELETE skill categories error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
