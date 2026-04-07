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

// GET all recommendations (public)
export async function GET() {
  try {
    const db = getDatabase();
    const recommendations = db
      .prepare('SELECT * FROM recommendations ORDER BY featured DESC, display_order ASC')
      .all();

    const result = recommendations.map((rec: any) => ({
      ...rec,
      authorName: rec.author_name,
      authorTitle: rec.author_title,
      authorCompany: rec.author_company,
      displayOrder: rec.display_order,
      featured: rec.featured === 1,
    }));

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error('GET recommendations error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST create recommendation (admin only)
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
    const data = recommendationSchema.parse(body);

    const db = getDatabase();
    const result = db
      .prepare(`
        INSERT INTO recommendations (author_name, author_title, author_company, quote, featured, display_order)
        VALUES (?, ?, ?, ?, ?, ?)
      `)
      .run(
        data.author_name,
        data.author_title,
        data.author_company,
        data.quote,
        data.featured ? 1 : 0,
        data.display_order ?? 0
      );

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

    console.error('POST recommendations error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
