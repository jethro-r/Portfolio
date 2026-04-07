import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/db';

// GET featured projects only
export async function GET() {
  try {
    const db = getDatabase();
    const projects = db
      .prepare(`
        SELECT id, title, description, github_url, live_url, image_url, display_order
        FROM projects
        WHERE featured = 1
        ORDER BY display_order ASC
      `)
      .all() as Array<{
        id: number;
        title: string;
        description: string;
        github_url: string;
        live_url: string | null;
        image_url: string | null;
        display_order: number;
      }>;

    // Get technologies for each project
    const result = projects.map((proj) => {
      const technologies = db
        .prepare('SELECT technology FROM project_technologies WHERE project_id = ?')
        .all(proj.id)
        .map((row: any) => row.technology);

      return {
        ...proj,
        githubUrl: proj.github_url,
        liveUrl: proj.live_url,
        imageUrl: proj.image_url,
        displayOrder: proj.display_order,
        technologies,
      };
    });

    return NextResponse.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error('GET featured projects error:', error);
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
