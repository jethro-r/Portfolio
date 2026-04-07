import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { z } from 'zod';

const recommendationSchema = z.object({
  author_name: z.string().min(1),
  author_title: z.string().min(1),
  author_company: z.string().min(1),
  quote: z.string().min(1),
  featured: z.boolean().optional(),
  display_order: z.number().int().min(0).optional(),
});

// GET single recommendation (public)
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const db = getDatabase();
    const recommendation = db
      .prepare('SELECT * FROM recommendations WHERE id = ?')
      .get(id) as {
        id: number;
        author_name: string;
        author_title: string;
        author_company: string;
        quote: string;
        featured: number;
        display_order: number;
      } | undefined;

    if (!recommendation) {
      return NextResponse.json(
        { success: false, error: 'Recommendation not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        ...recommendation,
        authorName: recommendation.author_name,
        authorTitle: recommendation.author_title,
        authorCompany: recommendation.author_company,
        displayOrder: recommendation.display_order,
        featured: recommendation.featured === 1,
      },
    });
  } catch (error) {
    console.error('GET recommendation error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// PUT update recommendation (admin only)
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
    const data = recommendationSchema.parse(body);

    const db = getDatabase();
    const result = db
      .prepare(`
        UPDATE recommendations
        SET author_name = ?, author_title = ?, author_company = ?, quote = ?, featured = ?, display_order = ?
        WHERE id = ?
      `)
      .run(
        data.author_name,
        data.author_title,
        data.author_company,
        data.quote,
        data.featured ? 1 : 0,
        data.display_order ?? 0,
        id
      );

    if (result.changes === 0) {
      return NextResponse.json(
        { success: false, error: 'Recommendation not found' },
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

    console.error('PUT recommendation error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// DELETE recommendation (admin only)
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
    const result = db.prepare('DELETE FROM recommendations WHERE id = ?').run(id);

    if (result.changes === 0) {
      return NextResponse.json(
        { success: false, error: 'Recommendation not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: { id: parseInt(id) },
    });
  } catch (error) {
    console.error('DELETE recommendation error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
