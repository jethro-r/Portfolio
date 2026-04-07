import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db';
import { getSession } from '@/lib/auth';

// GET all skills with categories (includes skill IDs for admin use)
export async function GET() {
  try {
    const db = getDatabase();
    const categories = db
      .prepare('SELECT id, name, display_order FROM skill_categories ORDER BY display_order ASC')
      .all() as Array<{ id: number; name: string; display_order: number }>;

    const result = categories.map((cat) => {
      const skillRows = db
        .prepare('SELECT id, name FROM skills WHERE category_id = ? ORDER BY display_order ASC')
        .all(cat.id) as Array<{ id: number; name: string }>;

      return {
        id: cat.id,
        name: cat.name,
        displayOrder: cat.display_order,
        // skills as string[] for public compatibility
        skills: skillRows.map((s) => s.name),
        // skillItems includes IDs for admin CRUD
        skillItems: skillRows,
      };
    });

    return NextResponse.json({ success: true, data: result });
  } catch (error) {
    console.error('GET skills error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}

// POST create a new skill (admin only)
export async function POST(request: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { name, categoryId } = body as { name: string; categoryId: number };

    if (!name?.trim() || !categoryId) {
      return NextResponse.json({ success: false, error: 'Name and categoryId are required' }, { status: 400 });
    }

    const db = getDatabase();
    const maxOrder = db
      .prepare('SELECT COALESCE(MAX(display_order), -1) as max FROM skills WHERE category_id = ?')
      .get(categoryId) as { max: number };

    const result = db
      .prepare('INSERT INTO skills (name, category_id, display_order) VALUES (?, ?, ?)')
      .run(name.trim(), categoryId, maxOrder.max + 1);

    return NextResponse.json({
      success: true,
      data: { id: result.lastInsertRowid, name: name.trim(), categoryId },
    });
  } catch (error) {
    console.error('POST skill error:', error);
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 });
  }
}
