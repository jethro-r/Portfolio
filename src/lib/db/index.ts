import Database from 'better-sqlite3';
import { readFileSync } from 'fs';
import { join } from 'path';

const dbPath = process.env.DATABASE_PATH || join(process.cwd(), 'data', 'portfolio.db');

let db: Database.Database | null = null;

export function getDatabase(): Database.Database {
  if (db) {
    return db;
  }

  // Ensure data directory exists
  const fs = require('fs');
  const dataDir = join(process.cwd(), 'data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  db = new Database(dbPath);
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');

  // Initialize schema (CREATE IF NOT EXISTS — safe to run every time)
  const schema = readFileSync(join(process.cwd(), 'src', 'lib', 'db', 'schema.sql'), 'utf-8');
  db.exec(schema);

  // Create admin user from env vars if none exists
  const adminCount = (db.prepare('SELECT COUNT(*) as count FROM admin_users').get() as { count: number }).count;
  if (adminCount === 0) {
    const username = process.env.ADMIN_USERNAME || 'admin';
    const passwordHash = process.env.ADMIN_PASSWORD_HASH;
    if (passwordHash) {
      db.prepare('INSERT INTO admin_users (username, password_hash) VALUES (?, ?)').run(username, passwordHash);
      console.log(`Admin user '${username}' created from environment variables.`);
    } else {
      console.warn('No admin user exists and ADMIN_PASSWORD_HASH env var is not set. Run the seed script to create an admin user.');
    }
  }

  return db;
}

export function closeDatabase(): void {
  if (db) {
    db.close();
    db = null;
  }
}

// Type helpers for database rows
export type DbPersonalInfo = {
  id: number;
  name: string;
  title: string;
  email: string;
  phone: string;
  github: string;
  location: string;
  bio: string;
  short_bio: string;
  updated_at: string;
};

export type DbSkillCategory = {
  id: number;
  name: string;
  display_order: number;
  created_at: string;
};

export type DbSkill = {
  id: number;
  category_id: number;
  name: string;
  display_order: number;
  created_at: string;
};

export type DbExperience = {
  id: number;
  title: string;
  company: string;
  period: string;
  description: string;
  type: 'work' | 'volunteer' | 'hobby';
  display_order: number;
  created_at: string;
  updated_at: string;
};

export type DbExperienceTechnology = {
  id: number;
  experience_id: number;
  technology: string;
};

export type DbExperienceResponsibility = {
  id: number;
  experience_id: number;
  responsibility: string;
  display_order: number;
};

export type DbProject = {
  id: number;
  title: string;
  description: string;
  github_url: string;
  live_url: string | null;
  image_url: string | null;
  featured: number;
  display_order: number;
  created_at: string;
  updated_at: string;
};

export type DbProjectTechnology = {
  id: number;
  project_id: number;
  technology: string;
};

export type DbEducation = {
  id: number;
  degree: string;
  institution: string;
  period: string;
  description: string | null;
  display_order: number;
  created_at: string;
};

export type DbRecommendation = {
  id: number;
  author_name: string;
  author_title: string;
  author_company: string;
  quote: string;
  featured: number;
  display_order: number;
  created_at: string;
};

export type DbAdminUser = {
  id: number;
  username: string;
  password_hash: string;
  created_at: string;
  last_login: string | null;
};

export type DbApiSession = {
  id: string;
  user_id: number;
  expires_at: string;
  created_at: string;
};
