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

// GET all education (public)
export async function GET() {
  try {
    const db = getDatabase();
    const education = db
      .prepare('SELECT * FROM education ORDER BY display_order ASC')
      .all();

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

// POST create education (admin only)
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
    const data = educationSchema.parse(body);

    const db = getDatabase();
    const result = db
      .prepare(`
        INSERT INTO education (degree, institution, period, description, display_order)
        VALUES (?, ?, ?, ?, ?)
      `)
      .run(data.degree, data.institution, data.period, data.description ?? null, data.display_order ?? 0);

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

    console.error('POST education error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
