import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { z } from 'zod';

const personalInfoSchema = z.object({
  name: z.string().min(1),
  title: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(1),
  github: z.string().url(),
  location: z.string().min(1),
  bio: z.string().min(1),
  shortBio: z.string().min(1),
});

// GET personal info (public)
export async function GET() {
  try {
    const db = getDatabase();
    const personal = db
      .prepare('SELECT * FROM personal_info WHERE id = 1')
      .get() as { id: number; name: string; title: string; email: string; phone: string; github: string; location: string; bio: string; short_bio: string } | undefined;

    if (!personal) {
      return NextResponse.json(
        { success: false, error: 'Personal info not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        id: personal.id,
        name: personal.name,
        title: personal.title,
        email: personal.email,
        phone: personal.phone,
        github: personal.github,
        location: personal.location,
        bio: personal.bio,
        shortBio: personal.short_bio,
      },
    });
  } catch (error) {
    console.error('GET personal info error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// PUT personal info (admin only)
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
    const data = personalInfoSchema.parse(body);

    const db = getDatabase();
    db.prepare(`
      INSERT INTO personal_info (id, name, title, email, phone, github, location, bio, short_bio)
      VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        name = excluded.name,
        title = excluded.title,
        email = excluded.email,
        phone = excluded.phone,
        github = excluded.github,
        location = excluded.location,
        bio = excluded.bio,
        short_bio = excluded.short_bio,
        updated_at = datetime('now')
    `).run(
      data.name,
      data.title,
      data.email,
      data.phone,
      data.github,
      data.location,
      data.bio,
      data.shortBio
    );

    return NextResponse.json({
      success: true,
      data: {
        id: 1,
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

    console.error('PUT personal info error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
